import { HttpClient, type HttpClientConfig } from './http-client';
import { AuthApi } from './resources/auth-api';
import { ContactApi } from './resources/contact-api';
import { LeasesApi } from './resources/leases-api';
import { MaintenanceApi } from './resources/maintenance-api';
import { PaymentsApi } from './resources/payments-api';
import { PropertiesApi } from './resources/properties-api';
import { StaffApi } from './resources/staff-api';
import { UsersApi } from './resources/users-api';

/** Every API resource, grouped. */
export interface ApiClient {
  auth: AuthApi;
  contact: ContactApi;
  leases: LeasesApi;
  maintenance: MaintenanceApi;
  payments: PaymentsApi;
  properties: PropertiesApi;
  staff: StaffApi;
  users: UsersApi;
}

/**
 * Build a typed client for the Suqasa API.
 * @param config Transport configuration.
 * @returns The grouped resource clients.
 */
export function createApiClient(config: HttpClientConfig): ApiClient {
  const http = new HttpClient(config);
  return {
    auth: new AuthApi(http),
    contact: new ContactApi(http),
    leases: new LeasesApi(http),
    maintenance: new MaintenanceApi(http),
    payments: new PaymentsApi(http),
    properties: new PropertiesApi(http),
    staff: new StaffApi(http),
    users: new UsersApi(http),
  };
}
