const DEFAULT_DESTINATION = '/dashboard';

/**
 * Accept only same-site dashboard paths as post-login destinations, which
 * prevents open-redirect attacks through the ``next`` query parameter.
 * @param candidate Raw ``next`` value from the URL.
 * @returns A safe internal path.
 */
export function safeRedirectPath(candidate: string | null | undefined): string {
  if (!candidate || !candidate.startsWith('/dashboard')) {
    return DEFAULT_DESTINATION;
  }
  if (candidate.startsWith('//') || candidate.includes('\\') || /[\r\n\t]/.test(candidate)) {
    return DEFAULT_DESTINATION;
  }
  return candidate;
}
