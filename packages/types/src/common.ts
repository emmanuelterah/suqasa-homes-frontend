/** Identifier of any resource, a UUID string. */
export type Id = string;

/** ISO 8601 date (YYYY-MM-DD). */
export type IsoDate = string;

/** ISO 8601 timestamp. */
export type IsoDateTime = string;

/** Decimal amount serialised as a string to avoid floating point errors. */
export type Money = string;

/** Pagination details returned with every list. */
export interface PageMeta {
  total: number;
  offset: number;
  limit: number;
}

/** One page of a list endpoint. */
export interface Page<T> {
  items: T[];
  meta: PageMeta;
}

/** Query parameters accepted by list endpoints. */
export interface PageQuery {
  offset?: number;
  limit?: number;
}

/** Plain acknowledgement returned by commands. */
export interface MessageResponse {
  message: string;
}

/** A field level validation problem. */
export interface FieldError {
  field: string;
  message: string;
}

/** Error envelope returned by every failing API call. */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: FieldError[];
  };
}
