import { createApiClient, type ApiClient } from '@suqasa/api-client';

const API_BASE = '/api/v1';

/**
 * Ask the API for a new access cookie using the refresh cookie.
 * @returns Whether the session was refreshed.
 */
async function refreshSession(): Promise<boolean> {
  const response = await fetch(`${API_BASE}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}',
    credentials: 'same-origin',
    cache: 'no-store',
  }).catch(() => null);
  return Boolean(response?.ok);
}

/**
 * Browser API client. It calls this app's own ``/api`` route, so session
 * cookies stay first-party and HttpOnly, and a 401 triggers one silent refresh.
 */
export const api: ApiClient = createApiClient({
  baseUrl: API_BASE,
  credentials: 'same-origin',
  refreshSession,
});
