'use client';

import { useState, type ReactNode } from 'react';

import { Sidebar } from '../Sidebar';
import { Topbar } from '../Topbar';
import styles from './DashboardShell.module.css';

/**
 * Dashboard frame: sidebar, top bar and the active page.
 * @param props Page content.
 * @returns The layout.
 */
export function DashboardShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className={styles.shell}>
      <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
      <div className={styles.main}>
        <Topbar menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
