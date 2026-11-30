import type { ApiErrorBody, FieldError } from '@suqasa/types';

/** Status used when the request never reached the API. */
export const NETWORK_ERROR_STATUS = 0;

/** A failed API call with the server's error code and a user-safe message. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: FieldError[];

  /**
   * Create an API error.
   * @param status HTTP status, or 0 for network failures.
   * @param code Machine readable code from the API.
   * @param message Message that is safe to show to users.
   * @param details Optional per-field validation problems.
   */
  constructor(status: number, code: string, message: string, details: FieldError[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  /**
   * Build an error from a failed response, tolerating non-JSON bodies.
   * @param response The failed response.
   * @returns The parsed error.
   */
  static async fromResponse(response: Response): Promise<ApiError> {
    try {
      const body = (await response.json()) as Partial<ApiErrorBody>;
      const error = body.error;
      if (error && typeof error.message === 'string') {
        return new ApiError(response.status, error.code, error.message, error.details ?? []);
      }
    } catch {
      return ApiError.generic(response.status);
    }
    return ApiError.generic(response.status);
  }

  /**
   * Build a generic error when the body is unusable.
   * @param status HTTP status.
   * @returns A generic error.
   */
  static generic(status: number): ApiError {
    return new ApiError(status, 'unexpected_response', 'Something went wrong. Please try again.');
  }

  /**
   * Build the error used when the network request itself failed.
   * @returns A network error.
   */
  static network(): ApiError {
    return new ApiError(
      NETWORK_ERROR_STATUS,
      'network_error',
      'We could not reach the server. Check your connection and try again.',
    );
  }
}

/**
 * Narrow an unknown thrown value to an {@link ApiError}.
 * @param value Anything that was thrown.
 * @returns Whether the value is an ApiError.
 */
export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

/**
 * Turn any thrown value into a message that is safe to display.
 * @param value Anything that was thrown.
 * @returns A user-facing message.
 */
export function toUserMessage(value: unknown): string {
  if (!isApiError(value)) {
    return 'Something went wrong. Please try again.';
  }
  const firstDetail = value.details[0];
  return firstDetail ? `${firstDetail.field}: ${firstDetail.message}` : value.message;
}
