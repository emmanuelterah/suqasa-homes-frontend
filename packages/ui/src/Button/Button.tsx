import type { ButtonHTMLAttributes, ReactNode } from 'react';

import styles from './Button.module.css';

/** Visual styles a button can take. */
export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger';

/** Props for {@link Button}. */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

/**
 * Brand button. Disabled and announces a busy state while ``loading``.
 * @param props Button props.
 * @returns The button element.
 */
export function Button({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = [styles.button, styles[variant], fullWidth ? styles.fullWidth : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading ? 'Please wait…' : children}
    </button>
  );
}
