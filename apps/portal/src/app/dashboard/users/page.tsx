import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { UsersPanel } from '@/features/users/components/UsersPanel';

export const metadata: Metadata = { title: 'Users' };

/**
 * Users page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['admin']}>
      <UsersPanel />
    </RoleGate>
  );
}
