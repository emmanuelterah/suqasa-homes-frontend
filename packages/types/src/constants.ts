import type { MaintenancePriority, MaintenanceStatus } from './maintenance';
import type { PaymentMethod } from './payment';
import type { PropertyStatus, PropertyType } from './property';

/** Every property type, in display order. */
export const PROPERTY_TYPES: readonly PropertyType[] = [
  'apartment',
  'house',
  'villa',
  'condo',
  'studio',
];

/** Every property status, in display order. */
export const PROPERTY_STATUSES: readonly PropertyStatus[] = [
  'available',
  'occupied',
  'under_maintenance',
  'unlisted',
];

/** Every payment method, in display order. */
export const PAYMENT_METHODS: readonly PaymentMethod[] = ['mpesa', 'card', 'bank_transfer', 'cash'];

/** Every maintenance status, in workflow order. */
export const MAINTENANCE_STATUSES: readonly MaintenanceStatus[] = [
  'open',
  'assigned',
  'in_progress',
  'resolved',
  'cancelled',
];

/** Every maintenance priority, lowest first. */
export const MAINTENANCE_PRIORITIES: readonly MaintenancePriority[] = [
  'low',
  'medium',
  'high',
  'urgent',
];
