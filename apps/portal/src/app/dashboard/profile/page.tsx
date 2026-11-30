import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { ProfilePanel } from '@/features/profile/components/ProfilePanel';

export const metadata: Metadata = { title: 'Profile' };

/**
 * Profile page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['tenant', 'landlord', 'admin']}>
      <ProfilePanel />
    </RoleGate>
  );
}
