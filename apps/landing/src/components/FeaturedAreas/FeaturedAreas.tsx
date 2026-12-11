import Image from 'next/image';
import Link from 'next/link';
import { BsArrowRightShort } from 'react-icons/bs';

import type { FeaturedArea } from '@/content/featured';

import styles from './FeaturedAreas.module.css';

/** Props for {@link FeaturedAreas}. */
export interface FeaturedAreasProps {
  areas: FeaturedArea[];
}

/**
 * Grid of recommended neighbourhoods, each linking to a filtered search.
 * @param props Areas to show.
 * @returns The section.
 */
export function FeaturedAreas({ areas }: FeaturedAreasProps) {
  return (
    <section id="featured-areas" className={styles.section}>
      <header className={styles.intro}>
        <h2 className={styles.title}>Best recommendations</h2>
        <p className={styles.lead}>
          Start your journey to the perfect home with expert advice and personalised service.
        </p>
      </header>
      <div className={styles.grid}>
        {areas.map((area, index) => (
          <Link
            key={area.id}
            href={{ pathname: '/properties', query: { city: area.city } }}
            className={styles.card}
          >
            <div className={styles.imageWrap}>
              <Image
                src={area.image}
                alt={area.title}
                fill
                placeholder="blur"
                sizes="(max-width: 768px) 100vw, 25vw"
                className={styles.image}
              />
              <div className={styles.overlay}>
                <h3>{area.title}</h3>
                <BsArrowRightShort aria-hidden="true" className={styles.arrow} />
              </div>
            </div>
            <div className={styles.footer}>
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.city}>{area.city}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
