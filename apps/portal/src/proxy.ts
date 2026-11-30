import { NextResponse, type NextRequest } from 'next/server';

const ACCESS_COOKIE = 'suqasa_access';
const PROTECTED_PREFIX = '/dashboard';
const isDevelopment = process.env.NODE_ENV !== 'production';

/**
 * Build a strict Content-Security-Policy around a per-request nonce.
 * @param nonce Random value that marks the scripts Next.js is allowed to run.
 * @returns The policy string.
 */
function contentSecurityPolicy(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    `connect-src 'self'${isDevelopment ? ' ws:' : ''}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ');
}

/**
 * Send visitors without a session cookie to the login page, remembering where
 * they were going. The API still authorises every request; this only avoids
 * rendering an empty dashboard.
 * @param request Incoming request.
 * @returns A redirect, or undefined to continue.
 */
function redirectIfSignedOut(request: NextRequest): NextResponse | undefined {
  const { pathname, search } = request.nextUrl;
  if (!pathname.startsWith(PROTECTED_PREFIX) || request.cookies.has(ACCESS_COOKIE)) {
    return undefined;
  }
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

/**
 * Apply the authentication redirect and a nonce-based CSP to every page.
 * @param request Incoming request.
 * @returns The response to continue with.
 */
export function proxy(request: NextRequest): NextResponse {
  const redirect = redirectIfSignedOut(request);
  if (redirect) {
    return redirect;
  }
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const policy = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', policy);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', policy);
  return response;
}

export const config = {
  matcher: [
    {
      source: '/((?!api|_next/static|_next/image|images|favicon.ico).*)',
      missing: [{ type: 'header', key: 'next-router-prefetch' }],
    },
  ],
};
