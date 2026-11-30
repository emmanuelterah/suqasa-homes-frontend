'use client';

import type { UserProfile, UserRole } from '@suqasa/types';
import { Spinner } from '@suqasa/ui';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

import { api } from '@/lib/api-client';

/** Value shared with every dashboard component. */
export interface SessionValue {
  user: UserProfile;
  hasRole: (...roles: UserRole[]) => boolean;
  refreshUser: () => Promise<void>;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

/**
 * Load the signed-in user once and share it with the dashboard. Visitors
 * without a valid session are sent to the login page.
 * @param props Dashboard content.
 * @returns The provider, or a spinner while the session loads.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);

  const refreshUser = useCallback(async () => {
    setUser(await api.auth.session());
  }, []);

  useEffect(() => {
    api.auth
      .session()
      .catch(() => api.auth.refresh().then(() => api.auth.session()))
      .then(setUser, () => {
        const next = encodeURIComponent(window.location.pathname);
        router.replace(`/login?next=${next}`);
      });
  }, [router]);

  const signOut = useCallback(async () => {
    await api.auth.logout().catch(() => undefined);
    router.replace('/login');
  }, [router]);

  if (!user) {
    return <Spinner label="Checking your session" />;
  }

  const value: SessionValue = {
    user,
    hasRole: (...roles) => roles.includes(user.role),
    refreshUser,
    signOut,
  };
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

/**
 * Read the current session. Must be used inside {@link SessionProvider}.
 * @returns The session value.
 * @throws {Error} When used outside the provider.
 */
export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return value;
}
