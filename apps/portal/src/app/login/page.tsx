import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthShell } from '@/features/auth/components/AuthShell';
import { LoginFlow } from '@/features/auth/components/LoginFlow';

export const metadata: Metadata = { title: 'Sign in' };

/**
 * Sign in page.
 * @returns The page.
 */
export default function Page() {
  return (
    <AuthShell image="/images/login.jpg">
      <Suspense>
        <LoginFlow />
      </Suspense>
    </AuthShell>
  );
}
