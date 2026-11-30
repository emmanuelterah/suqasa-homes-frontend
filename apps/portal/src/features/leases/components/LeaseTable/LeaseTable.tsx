'use client';

import type { Lease } from '@suqasa/types';
import { Alert, Button, DataTable, StatusBadge, type Column } from '@suqasa/ui';
import { formatDate, formatKsh } from '@suqasa/utils';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';

/** Props for {@link LeaseTable}. */
export interface LeaseTableProps {
  leases: Lease[];
  canManage: boolean;
  onChanged: () => void;
}

/**
 * Table of leases; managers can end active ones.
 * @param props Leases, whether the user manages them, and a change callback.
 * @returns The table.
 */
export function LeaseTable({ leases, canManage, onChanged }: LeaseTableProps) {
  const { pending, error, run } = useSubmit();

  const endLease = (lease: Lease) => {
    if (!window.confirm(`End the lease for ${lease.property.title}?`)) {
      return;
    }
    void run(async () => {
      await api.leases.close(lease.id, { status: 'ended' });
      onChanged();
    });
  };

  const columns: Column<Lease>[] = [
    { key: 'property', header: 'Property', render: (row) => row.property.title },
    { key: 'tenant', header: 'Tenant', render: (row) => row.tenant.username },
    {
      key: 'period',
      header: 'Period',
      render: (row) => `${formatDate(row.start_date)} – ${formatDate(row.end_date)}`,
    },
    { key: 'rent', header: 'Rent', render: (row) => formatKsh(row.monthly_rent) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];
  if (canManage) {
    columns.push({
      key: 'actions',
      header: 'Actions',
      render: (row) =>
        row.status === 'active' ? (
          <Button variant="ghost" disabled={pending} onClick={() => endLease(row)}>
            End lease
          </Button>
        ) : null,
    });
  }

  return (
    <>
      {error ? <Alert tone="error">{error}</Alert> : null}
      <DataTable caption="Leases" columns={columns} rows={leases} rowKey={(row) => row.id} />
    </>
  );
}
