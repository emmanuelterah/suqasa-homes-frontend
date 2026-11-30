'use client';

import type { StaffMember } from '@suqasa/types';
import { Alert, Button, DataTable, StatusBadge, type Column } from '@suqasa/ui';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';

/** Props for {@link StaffTable}. */
export interface StaffTableProps {
  staff: StaffMember[];
  onChanged: () => void;
}

/**
 * Staff directory with activate/deactivate actions.
 * @param props Staff members and a change callback.
 * @returns The table.
 */
export function StaffTable({ staff, onChanged }: StaffTableProps) {
  const { pending, error, run } = useSubmit();

  const toggle = (member: StaffMember) => {
    void run(async () => {
      await api.staff.update(member.id, { is_active: !member.is_active });
      onChanged();
    });
  };

  const columns: Column<StaffMember>[] = [
    { key: 'name', header: 'Name', render: (row) => row.full_name },
    { key: 'trade', header: 'Trade', render: (row) => row.trade },
    { key: 'phone', header: 'Phone', render: (row) => row.phone },
    { key: 'email', header: 'Email', render: (row) => row.email ?? '—' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.is_active ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <Button variant="ghost" disabled={pending} onClick={() => toggle(row)}>
          {row.is_active ? 'Deactivate' : 'Activate'}
        </Button>
      ),
    },
  ];

  return (
    <>
      {error ? <Alert tone="error">{error}</Alert> : null}
      <DataTable caption="Staff" columns={columns} rows={staff} rowKey={(row) => row.id} />
    </>
  );
}
