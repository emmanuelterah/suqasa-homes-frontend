import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { LeasesPanel } from '@/features/leases/components/LeasesPanel';

export const metadata: Metadata = { title: 'Leases' };

/**
 * Leases page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['tenant', 'landlord', 'admin']}>
      <LeasesPanel />
    </RoleGate>
  );
}
