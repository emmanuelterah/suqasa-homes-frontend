import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi2';

import type { FeaturedArea } from '@/content/featured';

import styles from './FeaturedAreas.module.css';

/** Props for {@link FeaturedAreas}. */
export interface FeaturedAreasProps {
  areas: FeaturedArea[];
}

/**
 * Grid of recommended neighbourhoods, each linking to a filtered search. The
 * photo carries the card; the city and title sit on a soft scrim so the whole
 * tile reads as one tappable place.
 * @param props Areas to show.
 * @returns The section.
 */
export function FeaturedAreas({ areas }: FeaturedAreasProps) {
  return (
    <section id="featured-areas" className={styles.section} aria-labelledby="areas-title">
      <header className={styles.intro}>
        <div>
          <h2 id="areas-title" className={styles.title}>
            Best recommendations
          </h2>
          <p className={styles.lead}>
            Start your journey to the perfect home with expert advice and personalised service.
          </p>
        </div>
        <Link href="/properties" className={styles.seeAll}>
          All properties
          <HiArrowRight aria-hidden="true" />
        </Link>
      </header>
      <ul className={styles.grid}>
        {areas.map((area) => (
          <li key={area.id}>
            <Link
              href={{ pathname: '/properties', query: { city: area.city } }}
              className={styles.card}
            >
              <Image
                src={area.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                className={styles.image}
              />
              <span className={styles.overlay}>
                <span className={styles.text}>
                  <span className={styles.city}>{area.city}</span>
                  <span className={styles.name}>{area.title}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  <HiArrowRight />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
