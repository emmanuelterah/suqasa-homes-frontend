import type {
  Id,
  PageQuery,
  UserAdminView,
  UserPage,
  UserProfile,
  UserProfileUpdate,
  UserRole,
} from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Profile and account administration endpoints. */
export class UsersApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * Read the signed-in user's profile.
   * @returns The profile.
   */
  me(): Promise<UserProfile> {
    return this.http.request('GET', '/users/me');
  }

  /**
   * Update the signed-in user's profile.
   * @param body Allowed changes.
   * @returns The updated profile.
   */
  updateMe(body: UserProfileUpdate): Promise<UserProfile> {
    return this.http.request('PATCH', '/users/me', { body });
  }

  /**
   * List accounts (admins only).
   * @param query Pagination and optional role filter.
   * @returns A page of accounts.
   */
  list(query: PageQuery & { role?: UserRole } = {}): Promise<UserPage> {
    return this.http.request('GET', '/users', { query: { ...query } });
  }

  /**
   * Enable or disable an account (admins only).
   * @param id Account identifier.
   * @param active Desired state.
   * @returns The updated account.
   */
  setActive(id: Id, active: boolean): Promise<UserAdminView> {
    const action = active ? 'activate' : 'deactivate';
    return this.http.request('POST', `/users/${encodeURIComponent(id)}/${action}`);
  }
}
