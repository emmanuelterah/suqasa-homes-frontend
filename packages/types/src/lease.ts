import type { Id, IsoDate, IsoDateTime, Money, Page } from './common';
import type { UserContact } from './user';

/** Lifecycle state of a lease. */
export type LeaseStatus = 'active' | 'ended' | 'terminated';

/** The property a lease or payment refers to. */
export interface LeasedProperty {
  id: Id;
  title: string;
  address_line: string;
  city: string;
}

/** A lease agreement. */
export interface Lease {
  id: Id;
  property: LeasedProperty;
  tenant: UserContact;
  start_date: IsoDate;
  end_date: IsoDate;
  monthly_rent: Money;
  deposit: Money;
  status: LeaseStatus;
  created_at: IsoDateTime;
}

/** Fields used to open a lease. */
export interface LeaseCreate {
  property_id: Id;
  tenant_id: Id;
  start_date: IsoDate;
  end_date: IsoDate;
  monthly_rent: Money;
  deposit?: Money;
}

/** Close an active lease. */
export interface LeaseClose {
  status: Exclude<LeaseStatus, 'active'>;
}

/** A page of leases. */
export type LeasePage = Page<Lease>;
