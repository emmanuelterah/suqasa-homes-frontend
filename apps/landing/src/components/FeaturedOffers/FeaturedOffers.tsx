import { formatKsh } from '@suqasa/utils';
import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';
import { MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md';

import type { FeaturedOffer } from '@/content/featured';

import styles from './FeaturedOffers.module.css';

/** Props for {@link FeaturedOffers}. */
export interface FeaturedOffersProps {
  offers: FeaturedOffer[];
}

/**
 * Cards highlighting affordable rentals. The whole card is one target: its
 * link stretches over the card, so the photo, price and facts are all
 * tappable while the markup keeps a single, well-named link per card.
 * @param props Offers to show.
 * @returns The section.
 */
export function FeaturedOffers({ offers }: FeaturedOffersProps) {
  return (
    <section className={styles.section} aria-labelledby="offers-title">
      <header className={styles.intro}>
        <div>
          <h2 id="offers-title" className={styles.title}>
            Special offers
          </h2>
          <p className={styles.lead}>Affordable rent and serene environments. Great value.</p>
        </div>
        <Link href="/properties" className={styles.seeAll}>
          Browse all homes
          <HiArrowRight aria-hidden="true" />
        </Link>
      </header>
      <ul className={styles.grid}>
        {offers.map((offer) => (
          <li key={offer.id}>
            <article className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={offer.image}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className={styles.image}
                />
                <span className={styles.badge}>For rent</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{offer.title}</h3>
                <p className={styles.location}>
                  <MdLocationOn aria-hidden="true" /> {offer.city}
                </p>
                <ul className={styles.amenities}>
                  <li>
                    <MdKingBed aria-hidden="true" /> {offer.bedrooms} bed
                  </li>
                  <li>
                    <MdBathtub aria-hidden="true" /> {offer.bathrooms} bath
                  </li>
                </ul>
                <div className={styles.footer}>
                  <p className={styles.price}>
                    {formatKsh(offer.rent)}
                    <span className={styles.period}>per month</span>
                  </p>
                  <Link
                    href={{ pathname: '/properties', query: { city: offer.city } }}
                    className={styles.link}
                  >
                    <span className="visually-hidden">{offer.title}: </span>
                    View similar
                    <HiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
