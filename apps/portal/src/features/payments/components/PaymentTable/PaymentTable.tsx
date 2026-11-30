import type { Payment } from '@suqasa/types';
import { DataTable, StatusBadge, type Column } from '@suqasa/ui';
import { formatDate, formatKsh, humanise } from '@suqasa/utils';

const COLUMNS: Column<Payment>[] = [
  { key: 'date', header: 'Paid on', render: (row) => formatDate(row.paid_at) },
  { key: 'period', header: 'Period', render: (row) => row.period_label },
  { key: 'property', header: 'Property', render: (row) => row.lease.property.title },
  { key: 'tenant', header: 'Tenant', render: (row) => row.lease.tenant.username },
  { key: 'amount', header: 'Amount', render: (row) => formatKsh(row.amount) },
  { key: 'method', header: 'Method', render: (row) => humanise(row.method) },
  { key: 'reference', header: 'Reference', render: (row) => row.reference },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
];

/** Props for {@link PaymentTable}. */
export interface PaymentTableProps {
  payments: Payment[];
}

/**
 * Read-only table of payments.
 * @param props Payments to show.
 * @returns The table.
 */
export function PaymentTable({ payments }: PaymentTableProps) {
  return <DataTable caption="Payments" columns={COLUMNS} rows={payments} rowKey={(r) => r.id} />;
}
