import type { Id, IsoDateTime, Page } from './common';
import type { LeasedProperty } from './lease';
import type { StaffSummary } from './staff';
import type { UserPublic } from './user';

/** Workflow state of a maintenance request. */
export type MaintenanceStatus = 'open' | 'assigned' | 'in_progress' | 'resolved' | 'cancelled';

/** Urgency of a maintenance request. */
export type MaintenancePriority = 'low' | 'medium' | 'high' | 'urgent';

/** A maintenance request. */
export interface MaintenanceRequest {
  id: Id;
  property: LeasedProperty;
  reported_by: UserPublic;
  assigned_staff: StaffSummary | null;
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  created_at: IsoDateTime;
  resolved_at: IsoDateTime | null;
}

/** Fields used to raise a request. */
export interface MaintenanceCreate {
  property_id: Id;
  title: string;
  description: string;
  priority?: MaintenancePriority;
}

/** Triage changes. */
export interface MaintenanceUpdate {
  status?: MaintenanceStatus;
  priority?: MaintenancePriority;
  assigned_staff_id?: Id;
}

/** A page of requests. */
export type MaintenancePage = Page<MaintenanceRequest>;
