import type { ReactNode } from 'react';

import styles from './PageHeader.module.css';

/** Props for {@link PageHeader}. */
export interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

/**
 * Title row at the top of every dashboard page.
 * @param props Title, description and optional actions.
 * @returns The header.
 */
export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}
