import { redirectToPortal } from '@/lib/portal-redirect';

export const dynamic = 'force-dynamic';

/**
 * Send visitors to the portal's register page.
 * @returns A redirect response.
 */
export function GET(): Response {
  return redirectToPortal('/register');
}
