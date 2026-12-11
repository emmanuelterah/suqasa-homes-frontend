import 'server-only';

import { portalUrl } from './env';

const FOUND = 307;

/**
 * Redirect to a page of the operations portal. Resolving the portal URL here,
 * per request, keeps every marketing page static and instantly navigable
 * while still letting one Docker image point at any environment.
 * @param path Portal path such as "/login".
 * @returns A temporary redirect.
 */
export function redirectToPortal(path: '/login' | '/register'): Response {
  return Response.redirect(`${portalUrl()}${path}`, FOUND);
}
