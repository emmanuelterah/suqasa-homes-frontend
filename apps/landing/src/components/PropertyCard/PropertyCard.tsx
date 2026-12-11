import type { PropertySummary } from '@suqasa/types';
import { RemoteImage, StatusBadge } from '@suqasa/ui';
import { formatKsh, humanise } from '@suqasa/utils';
import Link from 'next/link';
import { MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md';

import { IMAGES } from '@/assets/images';

import styles from './PropertyCard.module.css';

const FALLBACK_IMAGE = IMAGES.propertiesHero.src;

/** Props for {@link PropertyCard}. */
export interface PropertyCardProps {
  listing: PropertySummary;
}

/**
 * Summary card for one listing, linking to its detail page.
 * @param props The listing.
 * @returns The card.
 */
export function PropertyCard({ listing }: PropertyCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <RemoteImage
          src={listing.images[0]?.url}
          alt={listing.title}
          fallbackSrc={FALLBACK_IMAGE}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.row}>
          <p className={styles.price}>
            {formatKsh(listing.monthly_rent)}
            <span className={styles.period}> / month</span>
          </p>
          <StatusBadge status={listing.status} />
        </div>
        <h3 className={styles.title}>{listing.title}</h3>
        <p className={styles.location}>
          <MdLocationOn aria-hidden="true" /> {listing.address_line}, {listing.city}
        </p>
        <ul className={styles.facts}>
          <li>
            <MdKingBed aria-hidden="true" /> {listing.bedrooms} bed
          </li>
          <li>
            <MdBathtub aria-hidden="true" /> {listing.bathrooms} bath
          </li>
          <li>{humanise(listing.property_type)}</li>
        </ul>
        <Link href={`/properties/${listing.id}`} className={styles.link}>
          View details
        </Link>
      </div>
    </article>
  );
}
