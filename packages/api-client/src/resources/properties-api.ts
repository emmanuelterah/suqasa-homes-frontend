import type {
  Id,
  PageQuery,
  PropertyCreate,
  PropertyDetail,
  PropertyPage,
  PropertySearch,
  PropertyUpdate,
} from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Property listing endpoints. */
export class PropertiesApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * Search public listings.
   * @param query Search criteria and pagination.
   * @returns A page of listings.
   */
  search(query: PropertySearch = {}): Promise<PropertyPage> {
    return this.http.request('GET', '/properties', { query: { ...query } });
  }

  /**
   * Read one public listing.
   * @param id Property identifier.
   * @returns The listing with landlord contact details.
   */
  get(id: Id): Promise<PropertyDetail> {
    return this.http.request('GET', `/properties/${encodeURIComponent(id)}`);
  }

  /**
   * List properties the signed-in landlord or admin manages.
   * @param query Pagination.
   * @returns A page of listings.
   */
  listManaged(query: PageQuery = {}): Promise<PropertyPage> {
    return this.http.request('GET', '/properties/managed', { query: { ...query } });
  }

  /**
   * Create a listing.
   * @param body Listing data.
   * @returns The new listing.
   */
  create(body: PropertyCreate): Promise<PropertyDetail> {
    return this.http.request('POST', '/properties', { body });
  }

  /**
   * Update a listing.
   * @param id Property identifier.
   * @param body Changes.
   * @returns The updated listing.
   */
  update(id: Id, body: PropertyUpdate): Promise<PropertyDetail> {
    return this.http.request('PATCH', `/properties/${encodeURIComponent(id)}`, { body });
  }

  /**
   * Delete a listing without history.
   * @param id Property identifier.
   */
  remove(id: Id): Promise<void> {
    return this.http.request('DELETE', `/properties/${encodeURIComponent(id)}`);
  }
}
