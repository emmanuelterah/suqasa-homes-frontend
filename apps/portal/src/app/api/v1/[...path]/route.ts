import type { NextRequest } from 'next/server';

import { forwardToApi } from '@/server/api-proxy';

/** Route context carrying the catch-all path segments. */
interface RouteContext {
  params: Promise<{ path: string[] }>;
}

/**
 * Forward any supported method to the API.
 * @param request Incoming request.
 * @param context Route context.
 * @returns The proxied response.
 */
async function handle(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  return forwardToApi(request, path);
}

export const GET = handle;
export const POST = handle;
export const PATCH = handle;
export const DELETE = handle;
