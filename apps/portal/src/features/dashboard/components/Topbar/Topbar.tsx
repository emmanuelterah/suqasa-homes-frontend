'use client';

import { Button } from '@suqasa/ui';
import { humanise } from '@suqasa/utils';
import { HiMenu } from 'react-icons/hi';

import { useSession } from '@/features/auth/session';

import styles from './Topbar.module.css';

/** Props for {@link Topbar}. */
export interface TopbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
}

/**
 * Dashboard header with the user's identity and a sign-out button.
 * @param props Mobile menu state and toggle.
 * @returns The top bar.
 */
export function Topbar({ menuOpen, onToggleMenu }: TopbarProps) {
  const { user, signOut } = useSession();
  return (
    <header className={styles.topbar}>
      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={menuOpen}
        aria-controls="dashboard-sidebar"
        aria-label="Toggle navigation"
        onClick={onToggleMenu}
      >
        <HiMenu aria-hidden="true" />
      </button>
      <div className={styles.identity}>
        <span className={styles.name}>{user.username}</span>
        <span className={styles.role}>{humanise(user.role)}</span>
      </div>
      <Button variant="outline" onClick={() => void signOut()}>
        Sign out
      </Button>
    </header>
  );
}
