'use client';

import type { StaffPage } from '@suqasa/types';
import { Button, Card } from '@suqasa/ui';
import { useState } from 'react';

import { useSession } from '@/features/auth/session';
import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { MaintenanceForm } from '../MaintenanceForm';
import { MaintenanceTable } from '../MaintenanceTable';

const NO_STAFF: StaffPage = { items: [], meta: { total: 0, offset: 0, limit: 0 } };

/** Load maintenance requests visible to the user. */
const loadRequests = () => api.maintenance.list({ limit: 100 });

/** Load active staff for assignment. */
const loadStaff = () => api.staff.list({ limit: 100, active_only: true });

/** Tenants never see staff, so skip the request entirely. */
const loadNoStaff = () => Promise.resolve(NO_STAFF);

/**
 * Maintenance workflow: everyone can report, managers triage and assign.
 * @returns The panel.
 */
export function MaintenancePanel() {
  const { hasRole } = useSession();
  const canManage = hasRole('landlord', 'admin');
  const [reporting, setReporting] = useState(false);
  const requests = useResource(loadRequests);
  const staff = useResource(canManage ? loadStaff : loadNoStaff);
  return (
    <>
      <PageHeader
        title="Maintenance"
        description={canManage ? 'Triage and assign repair work.' : 'Report and track repairs.'}
        actions={
          reporting ? null : <Button onClick={() => setReporting(true)}>Report issue</Button>
        }
      />
      {reporting ? (
        <Card title="Report an issue">
          <MaintenanceForm
            onCancel={() => setReporting(false)}
            onCreated={() => {
              setReporting(false);
              requests.reload();
            }}
          />
        </Card>
      ) : null}
      <Card>
        <ResourceView resource={requests} emptyTitle="No maintenance requests">
          {(items) => (
            <MaintenanceTable
              requests={items}
              staff={staff.data?.items ?? []}
              canManage={canManage}
              onChanged={requests.reload}
            />
          )}
        </ResourceView>
      </Card>
    </>
  );
}
