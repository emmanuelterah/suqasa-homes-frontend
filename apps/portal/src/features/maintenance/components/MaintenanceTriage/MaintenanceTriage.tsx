'use client';

import {
  MAINTENANCE_STATUSES,
  type MaintenanceRequest,
  type MaintenanceStatus,
  type StaffMember,
} from '@suqasa/types';
import { humanise } from '@suqasa/utils';
import type { ChangeEvent } from 'react';

import styles from './MaintenanceTriage.module.css';

/** Props for {@link MaintenanceTriage}. */
export interface MaintenanceTriageProps {
  request: MaintenanceRequest;
  staff: StaffMember[];
  disabled: boolean;
  onChange: (changes: { status?: MaintenanceStatus; assigned_staff_id?: string }) => void;
}

/**
 * Inline controls to change a request's status and assignee.
 * @param props The request, available staff, a disabled flag and a change callback.
 * @returns The controls.
 */
export function MaintenanceTriage({ request, staff, disabled, onChange }: MaintenanceTriageProps) {
  const changeStatus = (event: ChangeEvent<HTMLSelectElement>) =>
    onChange({ status: event.target.value as MaintenanceStatus });
  const changeStaff = (event: ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value) {
      onChange({ assigned_staff_id: event.target.value });
    }
  };
  return (
    <div className={styles.controls}>
      <select
        aria-label={`Status of ${request.title}`}
        value={request.status}
        disabled={disabled}
        onChange={changeStatus}
        className={styles.select}
      >
        {MAINTENANCE_STATUSES.map((status) => (
          <option key={status} value={status}>
            {humanise(status)}
          </option>
        ))}
      </select>
      <select
        aria-label={`Assignee for ${request.title}`}
        value={request.assigned_staff?.id ?? ''}
        disabled={disabled}
        onChange={changeStaff}
        className={styles.select}
      >
        <option value="">Unassigned</option>
        {staff.map((member) => (
          <option key={member.id} value={member.id}>
            {member.full_name} ({member.trade})
          </option>
        ))}
      </select>
    </div>
  );
}
