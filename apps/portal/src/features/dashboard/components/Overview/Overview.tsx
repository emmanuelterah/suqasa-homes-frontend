'use client';

import { Alert, Card } from '@suqasa/ui';
import { MdBuild, MdDescription, MdHome, MdPayments } from 'react-icons/md';

import { useSession } from '@/features/auth/session';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { PageHeader } from '../PageHeader';
import { StatCard } from '../StatCard';
import styles from './Overview.module.css';

const COUNT_ONLY = { limit: 1 };

/** Load the number of leases visible to the user. */
const countLeases = () => api.leases.list(COUNT_ONLY).then((page) => page.meta.total);

/** Load the number of payments visible to the user. */
const countPayments = () => api.payments.list(COUNT_ONLY).then((page) => page.meta.total);

/** Load the number of maintenance requests visible to the user. */
const countRequests = () => api.maintenance.list(COUNT_ONLY).then((page) => page.meta.total);

/** Load the number of properties the user manages. */
const countProperties = () => api.properties.listManaged(COUNT_ONLY).then((p) => p.meta.total);

/**
 * Card shown only to landlords and admins with their property count.
 * @returns The stat card.
 */
function PropertiesStat() {
  const properties = useResource(countProperties);
  return (
    <StatCard
      label="Properties"
      value={properties.data}
      href="/dashboard/properties"
      icon={MdHome}
    />
  );
}

/**
 * Landing page of the dashboard with role-specific headline numbers.
 * @returns The overview.
 */
export function Overview() {
  const { user, hasRole } = useSession();
  const leases = useResource(countLeases);
  const payments = useResource(countPayments);
  const requests = useResource(countRequests);
  const error = leases.error ?? payments.error ?? requests.error;
  return (
    <>
      <PageHeader
        title={`Hello, ${user.username}`}
        description="Here is what is happening today."
      />
      {error ? <Alert tone="error">{error}</Alert> : null}
      <div className={styles.grid}>
        {hasRole('landlord', 'admin') ? <PropertiesStat /> : null}
        <StatCard
          label="Leases"
          value={leases.data}
          href="/dashboard/leases"
          icon={MdDescription}
        />
        <StatCard
          label="Payments"
          value={payments.data}
          href="/dashboard/payments"
          icon={MdPayments}
        />
        <StatCard
          label="Maintenance requests"
          value={requests.data}
          href="/dashboard/maintenance"
          icon={MdBuild}
        />
      </div>
      {hasRole('tenant') ? (
        <Card title="Your tenant ID">
          <p>
            Share this ID with your landlord so they can set up your lease:{' '}
            <code className={styles.code}>{user.id}</code>
          </p>
        </Card>
      ) : null}
    </>
  );
}
