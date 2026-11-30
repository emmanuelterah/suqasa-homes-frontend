'use client';

import { Button, Card } from '@suqasa/ui';
import { useState } from 'react';

import { useSession } from '@/features/auth/session';
import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { LeaseForm } from '../LeaseForm';
import { LeaseTable } from '../LeaseTable';

/** Load leases visible to the user. */
const loadLeases = () => api.leases.list({ limit: 100 });

/**
 * Leases overview; landlords and admins can open and end leases.
 * @returns The panel.
 */
export function LeasesPanel() {
  const { hasRole } = useSession();
  const canManage = hasRole('landlord', 'admin');
  const [creating, setCreating] = useState(false);
  const leases = useResource(loadLeases);
  return (
    <>
      <PageHeader
        title="Leases"
        description={canManage ? 'Tenancies on your properties.' : 'Your tenancy agreements.'}
        actions={
          canManage && !creating ? (
            <Button onClick={() => setCreating(true)}>New lease</Button>
          ) : null
        }
      />
      {creating ? (
        <Card title="New lease">
          <LeaseForm
            onCancel={() => setCreating(false)}
            onCreated={() => {
              setCreating(false);
              leases.reload();
            }}
          />
        </Card>
      ) : null}
      <Card>
        <ResourceView resource={leases} emptyTitle="No leases yet">
          {(items) => <LeaseTable leases={items} canManage={canManage} onChanged={leases.reload} />}
        </ResourceView>
      </Card>
    </>
  );
}
