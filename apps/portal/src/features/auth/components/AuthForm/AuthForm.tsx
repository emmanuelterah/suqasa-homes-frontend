import { Alert, Button } from '@suqasa/ui';
import type { FormEvent, ReactNode } from 'react';

import styles from './AuthForm.module.css';

/** Props for {@link AuthForm}. */
export interface AuthFormProps {
  title: string;
  description?: string;
  submitLabel: string;
  pending: boolean;
  error: string | null;
  onSubmit: (form: HTMLFormElement) => void;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Consistent wrapper for every authentication form.
 * @param props Heading, fields, submit state and an optional footer.
 * @returns The form.
 */
export function AuthForm({
  title,
  description,
  submitLabel,
  pending,
  error,
  onSubmit,
  footer,
  children,
}: AuthFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(event.currentTarget);
  };
  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
      </header>
      {children}
      {error ? <Alert tone="error">{error}</Alert> : null}
      <Button type="submit" loading={pending} fullWidth>
        {submitLabel}
      </Button>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </form>
  );
}
