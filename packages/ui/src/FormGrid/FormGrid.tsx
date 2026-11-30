import type { FormEvent, ReactNode } from 'react';

import styles from './FormGrid.module.css';

/** Props for {@link FormGrid}. */
export interface FormGridProps {
  onSubmit: (form: HTMLFormElement) => void;
  actions: ReactNode;
  children: ReactNode;
  ariaLabel: string;
}

/**
 * Responsive form layout: fields flow into columns, actions sit underneath.
 * @param props Submit handler, action buttons, fields and an accessible name.
 * @returns The form.
 */
export function FormGrid({ onSubmit, actions, children, ariaLabel }: FormGridProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(event.currentTarget);
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-label={ariaLabel}>
      <div className={styles.fields}>{children}</div>
      <div className={styles.actions}>{actions}</div>
    </form>
  );
}
