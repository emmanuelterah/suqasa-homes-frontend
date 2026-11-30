import styles from './StatusBadge.module.css';

const POSITIVE = new Set(['available', 'active', 'completed', 'resolved']);
const NEGATIVE = new Set(['terminated', 'failed', 'cancelled', 'urgent', 'unlisted']);

/** Props for {@link StatusBadge}. */
export interface StatusBadgeProps {
  status: string;
}

/**
 * Colour-coded pill for enum values such as statuses and priorities.
 * @param props The raw status value.
 * @returns The badge.
 */
export function StatusBadge({ status }: StatusBadgeProps) {
  const tone = POSITIVE.has(status) ? styles.positive : NEGATIVE.has(status) ? styles.negative : '';
  return <span className={`${styles.badge} ${tone}`}>{status.replaceAll('_', ' ')}</span>;
}
