import type { Metadata } from 'next';
import { Suspense } from 'react';

import { AuthShell } from '@/features/auth/components/AuthShell';
import { ForgotPasswordFlow } from '@/features/auth/components/ForgotPasswordFlow';

export const metadata: Metadata = { title: 'Forgot password' };

/**
 * Forgot password page.
 * @returns The page.
 */
export default function Page() {
  return (
    <AuthShell image="/images/login.jpg">
      <Suspense>
        <ForgotPasswordFlow />
      </Suspense>
    </AuthShell>
  );
}
