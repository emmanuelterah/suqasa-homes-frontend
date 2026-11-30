import type { Id, Lease, LeaseClose, LeaseCreate, LeasePage, PageQuery } from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Lease endpoints. */
export class LeasesApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * List leases visible to the user.
   * @param query Pagination.
   * @returns A page of leases.
   */
  list(query: PageQuery = {}): Promise<LeasePage> {
    return this.http.request('GET', '/leases', { query: { ...query } });
  }

  /**
   * Open a lease.
   * @param body Lease terms.
   * @returns The new lease.
   */
  create(body: LeaseCreate): Promise<Lease> {
    return this.http.request('POST', '/leases', { body });
  }

  /**
   * End or terminate an active lease.
   * @param id Lease identifier.
   * @param body Closing status.
   * @returns The closed lease.
   */
  close(id: Id, body: LeaseClose): Promise<Lease> {
    return this.http.request('POST', `/leases/${encodeURIComponent(id)}/close`, { body });
  }
}
