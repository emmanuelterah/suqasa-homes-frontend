import styles from './Spinner.module.css';

/** Props for {@link Spinner}. */
export interface SpinnerProps {
  label?: string;
}

/**
 * Loading indicator with an accessible label.
 * @param props Text announced to screen readers.
 * @returns The spinner.
 */
export function Spinner({ label = 'Loading' }: SpinnerProps) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}…</span>
    </div>
  );
}
