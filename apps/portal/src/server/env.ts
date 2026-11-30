import 'server-only';

/**
 * Origin of the API as reached from this server. It is never sent to browsers,
 * which only ever talk to this app's own ``/api`` route.
 * @returns The API origin without a trailing slash.
 * @throws {Error} When unset in production.
 */
export function apiOrigin(): string {
  const value = process.env.API_INTERNAL_URL;
  if (value) {
    return value.replace(/\/+$/, '');
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Environment variable API_INTERNAL_URL must be set');
  }
  return 'http://localhost:8000';
}
