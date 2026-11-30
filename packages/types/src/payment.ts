import type { Id, IsoDateTime, Money, Page } from './common';
import type { LeasedProperty } from './lease';
import type { UserPublic } from './user';

/** Channels through which rent can be paid. */
export type PaymentMethod = 'mpesa' | 'card' | 'bank_transfer' | 'cash';

/** Settlement state of a payment. */
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

/** A recorded payment. */
export interface Payment {
  id: Id;
  lease: { id: Id; property: LeasedProperty; tenant: UserPublic };
  amount: Money;
  method: PaymentMethod;
  status: PaymentStatus;
  reference: string;
  period_label: string;
  paid_at: IsoDateTime;
}

/** Fields used to record a payment. */
export interface PaymentCreate {
  lease_id: Id;
  amount: Money;
  method: PaymentMethod;
  reference: string;
  period_label: string;
  paid_at: IsoDateTime;
}

/** A page of payments. */
export type PaymentPage = Page<Payment>;
