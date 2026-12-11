import type { PropertySummary } from '@suqasa/types';
import { EmptyState } from '@suqasa/ui';

import { PropertyCard } from '@/components/PropertyCard';

import styles from './PropertyGrid.module.css';

/** Props for {@link PropertyGrid}. */
export interface PropertyGridProps {
  listings: PropertySummary[];
  total: number;
}

/**
 * Responsive grid of listing cards, or an empty state when nothing matches.
 * @param props Listings on this page and the total number of matches.
 * @returns The grid.
 */
export function PropertyGrid({ listings, total }: PropertyGridProps) {
  if (listings.length === 0) {
    return (
      <EmptyState title="No properties match your search">
        Try a different city, a higher budget or fewer filters.
      </EmptyState>
    );
  }
  return (
    <section aria-label="Search results">
      <p className={styles.count}>
        Showing <strong>{listings.length}</strong> of {total}{' '}
        {total === 1 ? 'property' : 'properties'}
      </p>
      <ul className={styles.grid}>
        {listings.map((listing) => (
          <li key={listing.id}>
            <PropertyCard listing={listing} />
          </li>
        ))}
      </ul>
    </section>
  );
}
