'use client';

import type { PropertySummary } from '@suqasa/types';
import { Alert, Button, DataTable, StatusBadge, type Column } from '@suqasa/ui';
import { formatKsh, humanise } from '@suqasa/utils';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';

/** Props for {@link PropertyTable}. */
export interface PropertyTableProps {
  properties: PropertySummary[];
  onChanged: () => void;
}

/**
 * Table of managed properties with publish and delete actions.
 * @param props Properties and a callback after any change.
 * @returns The table.
 */
export function PropertyTable({ properties, onChanged }: PropertyTableProps) {
  const { pending, error, run } = useSubmit();

  const toggleListing = (listing: PropertySummary) => {
    const status = listing.status === 'unlisted' ? 'available' : 'unlisted';
    void run(async () => {
      await api.properties.update(listing.id, { status });
      onChanged();
    });
  };

  const remove = (listing: PropertySummary) => {
    if (!window.confirm(`Delete "${listing.title}"? This cannot be undone.`)) {
      return;
    }
    void run(async () => {
      await api.properties.remove(listing.id);
      onChanged();
    });
  };

  const columns: Column<PropertySummary>[] = [
    { key: 'title', header: 'Property', render: (row) => `${row.title}, ${row.city}` },
    { key: 'type', header: 'Type', render: (row) => humanise(row.property_type) },
    { key: 'rent', header: 'Rent', render: (row) => formatKsh(row.monthly_rent) },
    { key: 'status', header: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <>
          {row.status === 'available' || row.status === 'unlisted' ? (
            <Button variant="ghost" disabled={pending} onClick={() => toggleListing(row)}>
              {row.status === 'unlisted' ? 'Publish' : 'Unlist'}
            </Button>
          ) : null}
          <Button variant="ghost" disabled={pending} onClick={() => remove(row)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      {error ? <Alert tone="error">{error}</Alert> : null}
      <DataTable
        caption="Your properties"
        columns={columns}
        rows={properties}
        rowKey={(r) => r.id}
      />
    </>
  );
}
