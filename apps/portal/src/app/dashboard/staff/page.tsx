import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { StaffPanel } from '@/features/staff/components/StaffPanel';

export const metadata: Metadata = { title: 'Staff' };

/**
 * Staff page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['landlord', 'admin']}>
      <StaffPanel />
    </RoleGate>
  );
}
