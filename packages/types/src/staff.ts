import type { Id, Page } from './common';

/** Short staff view embedded in other resources. */
export interface StaffSummary {
  id: Id;
  full_name: string;
  trade: string;
}

/** Full staff record. */
export interface StaffMember extends StaffSummary {
  phone: string;
  email: string | null;
  is_active: boolean;
}

/** Fields used to register staff. */
export interface StaffCreate {
  full_name: string;
  trade: string;
  phone: string;
  email?: string;
}

/** Partial staff update. */
export type StaffUpdate = Partial<StaffCreate> & { is_active?: boolean };

/** A page of staff. */
export type StaffPage = Page<StaffMember>;
