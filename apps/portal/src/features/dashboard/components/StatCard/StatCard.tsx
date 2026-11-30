import Link from 'next/link';
import type { IconType } from 'react-icons';

import styles from './StatCard.module.css';

/** Props for {@link StatCard}. */
export interface StatCardProps {
  label: string;
  value: number | string | null;
  href: string;
  icon: IconType;
}

/**
 * A single headline number linking to its section.
 * @param props Label, value (null while loading), link and icon.
 * @returns The card.
 */
export function StatCard({ label, value, href, icon: Icon }: StatCardProps) {
  return (
    <Link href={href} className={styles.card}>
      <Icon aria-hidden="true" className={styles.icon} />
      <span className={styles.value}>{value ?? '…'}</span>
      <span className={styles.label}>{label}</span>
    </Link>
  );
}
