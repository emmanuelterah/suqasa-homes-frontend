import styles from './MissionStatement.module.css';

const STATEMENTS = [
  {
    title: 'Our mission',
    body:
      'To empower property seekers and owners with a transparent, efficient platform for ' +
      'renting and managing homes in Kenya, so everyone can make informed decisions.',
  },
  {
    title: 'Our vision',
    body:
      'To become the benchmark in Kenyan real estate, known for customer satisfaction, ' +
      'innovation and sustainability, and to keep improving how people find a home.',
  },
];

/**
 * Mission and vision cards for the About page.
 * @returns The section.
 */
export function MissionStatement() {
  return (
    <section className={styles.section}>
      {STATEMENTS.map((statement) => (
        <article key={statement.title} className={styles.card}>
          <h2 className={styles.title}>{statement.title}</h2>
          <p>{statement.body}</p>
        </article>
      ))}
    </section>
  );
}
