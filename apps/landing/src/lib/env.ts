import 'server-only';

/**
 * Read a required server-side environment variable.
 * @param name Variable name.
 * @param fallback Value used during local development when the variable is unset.
 * @returns The configured value.
 * @throws {Error} When the variable is missing in production.
 */
function readEnv(name: string, fallback: string): string {
  const value = process.env[name];
  if (value) {
    return value;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error(`Environment variable ${name} must be set`);
  }
  return fallback;
}

/**
 * Base URL of the API as reached from this server, never exposed to browsers.
 * @returns The internal API URL including the version prefix.
 */
export function apiBaseUrl(): string {
  return `${readEnv('API_INTERNAL_URL', 'http://localhost:8000')}/api/v1`;
}

/**
 * Public URL of the operations portal, used for sign-in and sign-up links.
 * @returns The portal URL.
 */
export function portalUrl(): string {
  return readEnv('PORTAL_URL', 'http://localhost:3001');
}
