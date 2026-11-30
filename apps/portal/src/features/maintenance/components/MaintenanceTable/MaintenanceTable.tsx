'use client';

import type { MaintenanceRequest, MaintenanceUpdate, StaffMember } from '@suqasa/types';
import { Alert, DataTable, StatusBadge, type Column } from '@suqasa/ui';
import { formatDate } from '@suqasa/utils';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';

import { MaintenanceTriage } from '../MaintenanceTriage';

/** Props for {@link MaintenanceTable}. */
export interface MaintenanceTableProps {
  requests: MaintenanceRequest[];
  staff: StaffMember[];
  canManage: boolean;
  onChanged: () => void;
}

/**
 * Maintenance requests; managers can triage inline.
 * @param props Requests, staff, whether the user manages them, and a change callback.
 * @returns The table.
 */
export function MaintenanceTable({ requests, staff, canManage, onChanged }: MaintenanceTableProps) {
  const { pending, error, run } = useSubmit();

  const update = (request: MaintenanceRequest, changes: MaintenanceUpdate) => {
    void run(async () => {
      await api.maintenance.update(request.id, changes);
      onChanged();
    });
  };

  const columns: Column<MaintenanceRequest>[] = [
    { key: 'raised', header: 'Raised', render: (row) => formatDate(row.created_at) },
    { key: 'issue', header: 'Issue', render: (row) => row.title },
    { key: 'property', header: 'Property', render: (row) => row.property.title },
    { key: 'priority', header: 'Priority', render: (row) => <StatusBadge status={row.priority} /> },
    {
      key: 'status',
      header: canManage ? 'Status / assignee' : 'Status',
      render: (row) =>
        canManage ? (
          <MaintenanceTriage
            request={row}
            staff={staff}
            disabled={pending}
            onChange={(changes) => update(row, changes)}
          />
        ) : (
          <StatusBadge status={row.status} />
        ),
    },
  ];

  return (
    <>
      {error ? <Alert tone="error">{error}</Alert> : null}
      <DataTable
        caption="Maintenance requests"
        columns={columns}
        rows={requests}
        rowKey={(r) => r.id}
      />
    </>
  );
}
