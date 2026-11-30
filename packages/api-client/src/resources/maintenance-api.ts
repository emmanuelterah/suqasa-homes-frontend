import type {
  Id,
  MaintenanceCreate,
  MaintenancePage,
  MaintenanceRequest,
  MaintenanceUpdate,
  PageQuery,
} from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Maintenance request endpoints. */
export class MaintenanceApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * List requests visible to the user.
   * @param query Pagination.
   * @returns A page of requests.
   */
  list(query: PageQuery = {}): Promise<MaintenancePage> {
    return this.http.request('GET', '/maintenance-requests', { query: { ...query } });
  }

  /**
   * Raise a request.
   * @param body Request data.
   * @returns The new request.
   */
  create(body: MaintenanceCreate): Promise<MaintenanceRequest> {
    return this.http.request('POST', '/maintenance-requests', { body });
  }

  /**
   * Triage a request.
   * @param id Request identifier.
   * @param body Changes.
   * @returns The updated request.
   */
  update(id: Id, body: MaintenanceUpdate): Promise<MaintenanceRequest> {
    return this.http.request('PATCH', `/maintenance-requests/${encodeURIComponent(id)}`, {
      body,
    });
  }
}
