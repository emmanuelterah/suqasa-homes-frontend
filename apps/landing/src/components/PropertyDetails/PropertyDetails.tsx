import type { PropertyDetail } from '@suqasa/types';
import { RemoteImage, StatusBadge } from '@suqasa/ui';
import { formatKsh, humanise } from '@suqasa/utils';
import Link from 'next/link';
import { MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

import styles from './PropertyDetails.module.css';

const FALLBACK_IMAGE = '/images/properties-hero.jpg';

/** Props for {@link PropertyDetails}. */
export interface PropertyDetailsProps {
  listing: PropertyDetail;
  portalUrl: string;
}

/**
 * Full listing view with gallery, facts and landlord contact.
 * @param props The listing and the portal URL for applying.
 * @returns The detail view.
 */
export function PropertyDetails({ listing, portalUrl }: PropertyDetailsProps) {
  const facts = [
    { label: 'Type', value: humanise(listing.property_type) },
    { label: 'Bedrooms', value: listing.bedrooms },
    { label: 'Bathrooms', value: listing.bathrooms },
    { label: 'Size', value: `${listing.size_sqm} m²` },
  ];
  const images = listing.images.length ? listing.images : [{ url: '', position: 0 }];
  return (
    <article className={styles.layout}>
      <div className={styles.gallery}>
        {images.map((image) => (
          <div key={`${image.position}-${image.url}`} className={styles.imageWrap}>
            <RemoteImage src={image.url} alt={listing.title} fallbackSrc={FALLBACK_IMAGE} />
          </div>
        ))}
      </div>
      <div className={styles.main}>
        <Link href="/properties" className={styles.back}>
          ← Back to search
        </Link>
        <div className={styles.headline}>
          <h1 className={styles.title}>{listing.title}</h1>
          <StatusBadge status={listing.status} />
        </div>
        <p className={styles.location}>
          <MdLocationOn aria-hidden="true" /> {listing.address_line}, {listing.city}
        </p>
        <p className={styles.price}>
          {formatKsh(listing.monthly_rent)} <span className={styles.period}>per month</span>
        </p>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.description}>{listing.description}</p>
      </div>
      <aside className={styles.contact}>
        <h2 className={styles.contactTitle}>Contact the landlord</h2>
        <p className={styles.contactName}>{listing.landlord.username}</p>
        <a href={`tel:${listing.landlord.phone}`} className={styles.contactLink}>
          <MdPhone aria-hidden="true" /> {listing.landlord.phone}
        </a>
        <a href={`mailto:${listing.landlord.email}`} className={styles.contactLink}>
          <MdEmail aria-hidden="true" /> {listing.landlord.email}
        </a>
        <a href={`${portalUrl}/register`} className={styles.apply}>
          Create an account to apply
        </a>
      </aside>
    </article>
  );
}
