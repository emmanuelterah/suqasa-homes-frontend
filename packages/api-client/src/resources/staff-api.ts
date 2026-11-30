import type {
  Id,
  PageQuery,
  StaffCreate,
  StaffMember,
  StaffPage,
  StaffUpdate,
} from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Staff directory endpoints. */
export class StaffApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * List staff members.
   * @param query Pagination and an active-only flag.
   * @returns A page of staff.
   */
  list(query: PageQuery & { active_only?: boolean } = {}): Promise<StaffPage> {
    return this.http.request('GET', '/staff', { query: { ...query } });
  }

  /**
   * Register a staff member.
   * @param body Staff data.
   * @returns The new staff member.
   */
  create(body: StaffCreate): Promise<StaffMember> {
    return this.http.request('POST', '/staff', { body });
  }

  /**
   * Update a staff member.
   * @param id Staff identifier.
   * @param body Changes.
   * @returns The updated staff member.
   */
  update(id: Id, body: StaffUpdate): Promise<StaffMember> {
    return this.http.request('PATCH', `/staff/${encodeURIComponent(id)}`, { body });
  }
}
