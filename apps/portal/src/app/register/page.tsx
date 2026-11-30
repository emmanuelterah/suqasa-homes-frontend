import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthShell } from '@/features/auth/components/AuthShell';
import { RegisterFlow } from '@/features/auth/components/RegisterFlow';

export const metadata: Metadata = { title: 'Create account' };

/**
 * Create account page.
 * @returns The page.
 */
export default function Page() {
  return (
    <AuthShell image="/images/sign-up.jpg">
      <Suspense>
        <RegisterFlow />
      </Suspense>
    </AuthShell>
  );
}
