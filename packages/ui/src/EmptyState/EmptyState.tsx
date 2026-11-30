import type { ReactNode } from 'react';

import styles from './EmptyState.module.css';

/** Props for {@link EmptyState}. */
export interface EmptyStateProps {
  title: string;
  children?: ReactNode;
}

/**
 * Placeholder shown when a list has nothing to display.
 * @param props Heading and optional guidance.
 * @returns The empty state.
 */
export function EmptyState({ title, children }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <p className={styles.title}>{title}</p>
      {children ? <div className={styles.body}>{children}</div> : null}
    </div>
  );
}
