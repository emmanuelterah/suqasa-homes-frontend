'use client';

import { Button, Card } from '@suqasa/ui';
import { useState } from 'react';

import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { StaffForm } from '../StaffForm';
import { StaffTable } from '../StaffTable';

/** Load every staff member, including inactive ones. */
const loadStaff = () => api.staff.list({ limit: 100, active_only: false });

/**
 * Staff directory for landlords and admins.
 * @returns The panel.
 */
export function StaffPanel() {
  const [creating, setCreating] = useState(false);
  const staff = useResource(loadStaff);
  return (
    <>
      <PageHeader
        title="Staff"
        description="Technicians who can be assigned to maintenance requests."
        actions={creating ? null : <Button onClick={() => setCreating(true)}>Add staff</Button>}
      />
      {creating ? (
        <Card title="New staff member">
          <StaffForm
            onCancel={() => setCreating(false)}
            onCreated={() => {
              setCreating(false);
              staff.reload();
            }}
          />
        </Card>
      ) : null}
      <Card>
        <ResourceView resource={staff} emptyTitle="No staff registered yet">
          {(items) => <StaffTable staff={items} onChanged={staff.reload} />}
        </ResourceView>
      </Card>
    </>
  );
}
