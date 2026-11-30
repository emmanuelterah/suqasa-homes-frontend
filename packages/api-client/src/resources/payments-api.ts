import type { PageQuery, Payment, PaymentCreate, PaymentPage } from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Payment endpoints. */
export class PaymentsApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * List payments visible to the user.
   * @param query Pagination.
   * @returns A page of payments.
   */
  list(query: PageQuery = {}): Promise<PaymentPage> {
    return this.http.request('GET', '/payments', { query: { ...query } });
  }

  /**
   * Record a payment.
   * @param body Payment data.
   * @returns The recorded payment.
   */
  record(body: PaymentCreate): Promise<Payment> {
    return this.http.request('POST', '/payments', { body });
  }
}
