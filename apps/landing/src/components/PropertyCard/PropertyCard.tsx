import type { PropertySummary } from '@suqasa/types';
import { RemoteImage, StatusBadge } from '@suqasa/ui';
import { formatKsh, humanise } from '@suqasa/utils';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md';

import { IMAGES } from '@/assets/images';

import styles from './PropertyCard.module.css';

const FALLBACK_IMAGE = IMAGES.propertiesHero.src;

/** Props for {@link PropertyCard}. */
export interface PropertyCardProps {
  listing: PropertySummary;
}

/**
 * Summary card for one listing. Its "View details" link stretches over the
 * whole card so any part of it opens the listing.
 * @param props The listing.
 * @returns The card.
 */
export function PropertyCard({ listing }: PropertyCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <RemoteImage
          src={listing.images[0]?.url}
          alt=""
          fallbackSrc={FALLBACK_IMAGE}
          className={styles.image}
        />
        <span className={styles.status}>
          <StatusBadge status={listing.status} />
        </span>
      </div>
      <div className={styles.body}>
        <p className={styles.type}>{humanise(listing.property_type)}</p>
        <h3 className={styles.title}>{listing.title}</h3>
        <p className={styles.location}>
          <MdLocationOn aria-hidden="true" />
          <span>
            {listing.address_line}, {listing.city}
          </span>
        </p>
        <ul className={styles.facts}>
          <li>
            <MdKingBed aria-hidden="true" /> {listing.bedrooms} bed
          </li>
          <li>
            <MdBathtub aria-hidden="true" /> {listing.bathrooms} bath
          </li>
        </ul>
        <div className={styles.footer}>
          <p className={styles.price}>
            {formatKsh(listing.monthly_rent)}
            <span className={styles.period}>per month</span>
          </p>
          <Link href={`/properties/${listing.id}`} className={styles.link}>
            <span className="visually-hidden">{listing.title}: </span>
            View details
            <HiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
