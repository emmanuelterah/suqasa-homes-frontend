'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BsHouseCheck } from 'react-icons/bs';

import { useSession } from '@/features/auth/session';

import { navigationFor } from '../../lib/navigation';
import styles from './Sidebar.module.css';

/** Props for {@link Sidebar}. */
export interface SidebarProps {
  open: boolean;
  onNavigate: () => void;
}

/**
 * Role-aware dashboard navigation.
 * @param props Whether the mobile drawer is open and a close callback.
 * @returns The sidebar.
 */
export function Sidebar({ open, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useSession();
  return (
    <aside id="dashboard-sidebar" className={`${styles.sidebar} ${open ? styles.open : ''}`}>
      <Link href="/dashboard" className={styles.brand} onClick={onNavigate}>
        <BsHouseCheck aria-hidden="true" className={styles.brandIcon} /> Suqasa
      </Link>
      <nav aria-label="Dashboard">
        <ul className={styles.list}>
          {navigationFor(user.role).map(({ href, label, icon: Icon }) => {
            const active = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`${styles.link} ${active ? styles.active : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  <Icon aria-hidden="true" /> {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
