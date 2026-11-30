'use client';

import type { UserRole } from '@suqasa/types';
import { Alert } from '@suqasa/ui';
import type { ReactNode } from 'react';

import { useSession } from '@/features/auth/session';

/** Props for {@link RoleGate}. */
export interface RoleGateProps {
  roles: UserRole[];
  children: ReactNode;
}

/**
 * Hide a section from roles that cannot use it. This is a usability guard
 * only; the API enforces every permission on its own.
 * @param props Allowed roles and the protected content.
 * @returns The content or a notice.
 */
export function RoleGate({ roles, children }: RoleGateProps) {
  const { hasRole } = useSession();
  if (!hasRole(...roles)) {
    return <Alert tone="info">This section is not available for your account.</Alert>;
  }
  return <>{children}</>;
}
