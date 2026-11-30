import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthShell } from '@/features/auth/components/AuthShell';
import { ResetPasswordFlow } from '@/features/auth/components/ResetPasswordFlow';

export const metadata: Metadata = { title: 'Reset password' };

/**
 * Reset password page.
 * @returns The page.
 */
export default function Page() {
  return (
    <AuthShell image="/images/login.jpg">
      <Suspense>
        <ResetPasswordFlow />
      </Suspense>
    </AuthShell>
  );
}
