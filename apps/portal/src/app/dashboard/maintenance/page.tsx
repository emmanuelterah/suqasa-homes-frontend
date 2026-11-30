import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { MaintenancePanel } from '@/features/maintenance/components/MaintenancePanel';

export const metadata: Metadata = { title: 'Maintenance' };

/**
 * Maintenance page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['tenant', 'landlord', 'admin']}>
      <MaintenancePanel />
    </RoleGate>
  );
}
