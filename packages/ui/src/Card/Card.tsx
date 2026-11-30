import type { ReactNode } from 'react';

import styles from './Card.module.css';

/** Props for {@link Card}. */
export interface CardProps {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Surface that groups related content, with an optional title and actions.
 * @param props Title, header actions and content.
 * @returns The card.
 */
export function Card({ title, actions, children }: CardProps) {
  return (
    <section className={styles.card}>
      {title || actions ? (
        <header className={styles.header}>
          {title ? <h2 className={styles.title}>{title}</h2> : <span />}
          {actions}
        </header>
      ) : null}
      {children}
    </section>
  );
}
