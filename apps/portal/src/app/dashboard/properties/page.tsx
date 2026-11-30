import type { Metadata } from 'next';

import { RoleGate } from '@/features/dashboard/components/RoleGate';
import { PropertiesPanel } from '@/features/properties/components/PropertiesPanel';

export const metadata: Metadata = { title: 'Properties' };

/**
 * Properties page.
 * @returns The page.
 */
export default function Page() {
  return (
    <RoleGate roles={['landlord', 'admin']}>
      <PropertiesPanel />
    </RoleGate>
  );
}
