import { formatKsh } from '@suqasa/utils';
import Image from 'next/image';
import Link from 'next/link';
import { BsArrowRightShort } from 'react-icons/bs';
import { MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md';

import type { FeaturedOffer } from '@/content/featured';

import styles from './FeaturedOffers.module.css';

/** Props for {@link FeaturedOffers}. */
export interface FeaturedOffersProps {
  offers: FeaturedOffer[];
}

/**
 * Cards highlighting affordable rentals.
 * @param props Offers to show.
 * @returns The section.
 */
export function FeaturedOffers({ offers }: FeaturedOffersProps) {
  return (
    <section className={styles.section}>
      <header className={styles.intro}>
        <h2 className={styles.title}>Special offers</h2>
        <p className={styles.lead}>Affordable rent and serene environments. Great value.</p>
      </header>
      <div className={styles.grid}>
        {offers.map((offer) => (
          <article key={offer.id} className={styles.card}>
            <div className={styles.imageWrap}>
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, 33vw"
                className={styles.image}
              />
            </div>
            <div className={styles.body}>
              <div className={styles.priceRow}>
                <h3 className={styles.price}>{formatKsh(offer.rent)}</h3>
                <span className={styles.badge}>For rent</span>
              </div>
              <p className={styles.name}>{offer.title}</p>
              <ul className={styles.amenities}>
                <li>
                  <MdKingBed aria-hidden="true" /> {offer.bedrooms} bed
                </li>
                <li>
                  <MdBathtub aria-hidden="true" /> {offer.bathrooms} bath
                </li>
                <li>
                  <MdLocationOn aria-hidden="true" /> {offer.city}
                </li>
              </ul>
              <Link
                href={{ pathname: '/properties', query: { city: offer.city } }}
                className={styles.link}
              >
                View similar homes <BsArrowRightShort aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
