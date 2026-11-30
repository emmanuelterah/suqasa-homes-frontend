'use client';

import { Button, Card } from '@suqasa/ui';
import { useState } from 'react';

import { useSession } from '@/features/auth/session';
import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { PaymentForm } from '../PaymentForm';
import { PaymentTable } from '../PaymentTable';

/** Load payments visible to the user. */
const loadPayments = () => api.payments.list({ limit: 100 });

/**
 * Payment history; landlords and admins can record payments.
 * @returns The panel.
 */
export function PaymentsPanel() {
  const { hasRole } = useSession();
  const canRecord = hasRole('landlord', 'admin');
  const [recording, setRecording] = useState(false);
  const payments = useResource(loadPayments);
  return (
    <>
      <PageHeader
        title="Payments"
        description={canRecord ? 'Rent received on your properties.' : 'Your rent payments.'}
        actions={
          canRecord && !recording ? (
            <Button onClick={() => setRecording(true)}>Record payment</Button>
          ) : null
        }
      />
      {recording ? (
        <Card title="Record a payment">
          <PaymentForm
            onCancel={() => setRecording(false)}
            onCreated={() => {
              setRecording(false);
              payments.reload();
            }}
          />
        </Card>
      ) : null}
      <Card>
        <ResourceView resource={payments} emptyTitle="No payments recorded yet">
          {(items) => <PaymentTable payments={items} />}
        </ResourceView>
      </Card>
    </>
  );
}
