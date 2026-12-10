import type { ReactNode } from 'react';
import { HiOutlineEye, HiOutlineFlag } from 'react-icons/hi2';

import styles from './MissionStatement.module.css';

/** One statement with its label and icon. */
interface Statement {
  title: string;
  icon: ReactNode;
  body: string;
}

const STATEMENTS: Statement[] = [
  {
    title: 'Our mission',
    icon: <HiOutlineFlag />,
    body:
      'To empower property seekers and owners with a transparent, efficient platform for ' +
      'renting and managing homes in Kenya, so everyone can make informed decisions.',
  },
  {
    title: 'Our vision',
    icon: <HiOutlineEye />,
    body:
      'To become the benchmark in Kenyan real estate, known for customer satisfaction, ' +
      'innovation and sustainability, and to keep improving how people find a home.',
  },
];

/**
 * Mission and vision for the About page, set as two statements side by side.
 * The statements themselves carry the section in large type; a small label
 * with an icon names each one, and a hairline divides them.
 * @returns The section.
 */
export function MissionStatement() {
  return (
    <section className={styles.section} aria-label="Mission and vision">
      {STATEMENTS.map((statement) => (
        <article key={statement.title} className={styles.statement}>
          <h2 className={styles.label}>
            <span className={styles.icon} aria-hidden="true">
              {statement.icon}
            </span>
            {statement.title}
          </h2>
          <p className={styles.body}>{statement.body}</p>
        </article>
      ))}
    </section>
  );
}
