import { ApiError } from './errors';
import { toQueryString, type QueryParams } from './query-string';

/** HTTP verbs used by the API. */
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

/** Options for a single request. */
export interface RequestOptions {
  body?: unknown;
  query?: QueryParams;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

/** Configuration for {@link HttpClient}. */
export interface HttpClientConfig {
  baseUrl: string;
  fetchImpl?: typeof fetch;
  credentials?: RequestCredentials;
  cache?: RequestCache;
  defaultHeaders?: Record<string, string>;
  refreshSession?: () => Promise<boolean>;
}

const BODY_METHODS = new Set<HttpMethod>(['POST', 'PATCH']);
const NO_CONTENT = 204;
const UNAUTHORIZED = 401;
const AUTH_PATH_PREFIX = '/auth/';

/** Thin JSON-over-fetch transport with one transparent session refresh on 401. */
export class HttpClient {
  private readonly config: HttpClientConfig;
  private refreshInFlight: Promise<boolean> | null = null;

  /**
   * Create the client.
   * @param config Base URL, fetch implementation and session refresh hook.
   */
  constructor(config: HttpClientConfig) {
    this.config = config;
  }

  /**
   * Send a request and decode the JSON response.
   * @param method HTTP method.
   * @param path Path relative to the base URL, starting with "/".
   * @param options Body, query string, headers and abort signal.
   * @returns The decoded response body.
   * @throws {ApiError} When the request fails or the API returns an error.
   */
  async request<T>(method: HttpMethod, path: string, options: RequestOptions = {}): Promise<T> {
    const response = await this.send(method, path, options);
    if (response.status === UNAUTHORIZED && this.canRefresh(path) && (await this.refresh())) {
      return this.decode<T>(await this.send(method, path, options));
    }
    return this.decode<T>(response);
  }

  /**
   * Perform the fetch call.
   * @param method HTTP method.
   * @param path Request path.
   * @param options Request options.
   * @returns The raw response.
   * @throws {ApiError} When the network request fails.
   */
  private async send(method: HttpMethod, path: string, options: RequestOptions): Promise<Response> {
    const fetchImpl = this.config.fetchImpl ?? fetch;
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...this.config.defaultHeaders,
      ...options.headers,
    };
    const init: RequestInit = {
      method,
      headers,
      credentials: this.config.credentials ?? 'same-origin',
      cache: this.config.cache ?? 'no-store',
      signal: options.signal ?? null,
    };
    if (BODY_METHODS.has(method)) {
      headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(options.body ?? {});
    }
    const url = `${this.config.baseUrl}${path}${toQueryString(options.query)}`;
    try {
      return await fetchImpl(url, init);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw error;
      }
      throw ApiError.network();
    }
  }

  /**
   * Decode a response or raise its error.
   * @param response The raw response.
   * @returns The decoded body.
   * @throws {ApiError} When the status is not successful.
   */
  private async decode<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw await ApiError.fromResponse(response);
    }
    if (response.status === NO_CONTENT) {
      return undefined as T;
    }
    try {
      return (await response.json()) as T;
    } catch {
      throw ApiError.generic(response.status);
    }
  }

  /**
   * Decide whether a 401 may trigger a refresh. Auth endpoints never do.
   * @param path Request path.
   * @returns Whether to attempt a refresh.
   */
  private canRefresh(path: string): boolean {
    return Boolean(this.config.refreshSession) && !path.startsWith(AUTH_PATH_PREFIX);
  }

  /**
   * Refresh the session once, sharing the result between concurrent callers.
   * @returns Whether the session was refreshed.
   */
  private async refresh(): Promise<boolean> {
    const refreshSession = this.config.refreshSession;
    if (!refreshSession) {
      return false;
    }
    this.refreshInFlight ??= refreshSession().finally(() => {
      this.refreshInFlight = null;
    });
    return this.refreshInFlight;
  }
}
