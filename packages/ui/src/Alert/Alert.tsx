import type { ReactNode } from 'react';

import styles from './Alert.module.css';

/** Tone of an {@link Alert}. */
export type AlertTone = 'info' | 'success' | 'error';

/** Props for {@link Alert}. */
export interface AlertProps {
  tone?: AlertTone;
  children: ReactNode;
}

/**
 * Inline status message announced to assistive technology.
 * @param props Tone and content.
 * @returns The alert.
 */
export function Alert({ tone = 'info', children }: AlertProps) {
  return (
    <div className={`${styles.alert} ${styles[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
