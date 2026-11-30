/** Values that can be sent as query parameters. */
export type QueryValue = string | number | boolean | null | undefined;

/** A flat map of query parameters. */
export type QueryParams = Record<string, QueryValue>;

/**
 * Serialise query parameters, skipping empty values.
 * @param params Parameters to encode.
 * @returns A string starting with "?" or an empty string.
 */
export function toQueryString(params: QueryParams = {}): string {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  });
  const encoded = search.toString();
  return encoded ? `?${encoded}` : '';
}
