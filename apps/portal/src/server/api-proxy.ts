import 'server-only';

import type { NextRequest } from 'next/server';

import { apiOrigin } from './env';

const SAFE_SEGMENT = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_SEGMENTS = 6;
const MAX_BODY_BYTES = 1_048_576;
const UPSTREAM_TIMEOUT_MS = 15_000;
const FORWARDED_REQUEST_HEADERS = ['accept', 'content-type', 'cookie', 'user-agent'];
const FORWARDED_RESPONSE_HEADERS = ['content-type', 'retry-after'];
const METHODS_WITH_BODY = new Set(['POST', 'PATCH', 'PUT']);

/**
 * Build a JSON error response in the API's error envelope.
 * @param status HTTP status.
 * @param code Machine readable code.
 * @param message User-facing message.
 * @returns The response.
 */
function errorResponse(status: number, code: string, message: string): Response {
  return Response.json({ error: { code, message } }, { status });
}

/**
 * Validate the catch-all path so only plain API paths can be reached.
 * @param segments Path segments after ``/api/v1``.
 * @returns The joined path, or null when any segment is unsafe.
 */
function safePath(segments: string[]): string | null {
  const valid =
    segments.length > 0 &&
    segments.length <= MAX_SEGMENTS &&
    segments.every((segment) => SAFE_SEGMENT.test(segment));
  return valid ? segments.join('/') : null;
}

/**
 * Copy an allowlist of request headers and add the client address.
 * @param request Incoming request.
 * @returns Headers for the upstream call.
 */
function upstreamHeaders(request: NextRequest): Headers {
  const headers = new Headers();
  FORWARDED_REQUEST_HEADERS.forEach((name) => {
    const value = request.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  });
  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (clientIp) {
    headers.set('x-forwarded-for', clientIp);
  }
  return headers;
}

/**
 * Read the request body, enforcing the size limit.
 * @param request Incoming request.
 * @returns The body, undefined for bodiless methods, or null when too large.
 */
async function readBody(request: NextRequest): Promise<ArrayBuffer | undefined | null> {
  if (!METHODS_WITH_BODY.has(request.method)) {
    return undefined;
  }
  const declared = Number(request.headers.get('content-length') ?? '0');
  if (declared > MAX_BODY_BYTES) {
    return null;
  }
  const body = await request.arrayBuffer();
  return body.byteLength > MAX_BODY_BYTES ? null : body;
}

/**
 * Copy the upstream status, allowlisted headers and every Set-Cookie header.
 * @param upstream Response from the API.
 * @returns The response for the browser.
 */
function downstreamResponse(upstream: Response): Response {
  const headers = new Headers({ 'cache-control': 'no-store' });
  FORWARDED_RESPONSE_HEADERS.forEach((name) => {
    const value = upstream.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  });
  upstream.headers.getSetCookie().forEach((cookie) => headers.append('set-cookie', cookie));
  return new Response(upstream.body, { status: upstream.status, headers });
}

/**
 * Forward a browser request to the API so cookies stay first-party and the API
 * is never exposed directly to browsers.
 * @param request Incoming request.
 * @param segments Path segments after ``/api/v1``.
 * @returns The API's response, or a gateway error.
 */
export async function forwardToApi(request: NextRequest, segments: string[]): Promise<Response> {
  const path = safePath(segments);
  if (!path) {
    return errorResponse(404, 'not_found', 'Not found');
  }
  const body = await readBody(request);
  if (body === null) {
    return errorResponse(413, 'payload_too_large', 'The request body is too large');
  }
  const target = `${apiOrigin()}/api/v1/${path}${request.nextUrl.search}`;
  try {
    const upstream = await fetch(target, {
      method: request.method,
      headers: upstreamHeaders(request),
      body,
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    return downstreamResponse(upstream);
  } catch {
    return errorResponse(502, 'bad_gateway', 'The service is temporarily unavailable');
  }
}
