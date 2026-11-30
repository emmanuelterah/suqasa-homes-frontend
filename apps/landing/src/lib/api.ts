import 'server-only';

import { createApiClient, type ApiClient } from '@suqasa/api-client';

import { apiBaseUrl } from './env';

/**
 * Build a server-side API client. Requests run from the Next.js server, so the
 * API address and any credentials never reach the browser.
 * @returns A typed API client.
 */
export function serverApi(): ApiClient {
  return createApiClient({ baseUrl: apiBaseUrl(), credentials: 'omit', cache: 'no-store' });
}
