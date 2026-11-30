import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { PaymentsPanel } from '@/features/payments/components/PaymentsPanel';

export const metadata: Metadata = { title: 'Payments' };

/**
 * Payments page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['tenant', 'landlord', 'admin']}>
      <PaymentsPanel />
    </RoleGate>
  );
}
