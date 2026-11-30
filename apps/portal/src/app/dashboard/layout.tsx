import type { ReactNode } from 'react';

import { SessionProvider } from '@/features/auth/session';
import { DashboardShell } from '@/features/dashboard/components/DashboardShell';

/**
 * Authenticated area: loads the session once and wraps pages in the dashboard frame.
 * @param props Page content.
 * @returns The layout.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <DashboardShell>{children}</DashboardShell>
    </SessionProvider>
  );
}
