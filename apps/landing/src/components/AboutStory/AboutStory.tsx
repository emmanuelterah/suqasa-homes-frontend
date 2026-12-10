import Image from 'next/image';

import { IMAGES } from '@/assets/images';

import styles from './AboutStory.module.css';

/**
 * The company story shown on the About page.
 * @returns The section.
 */
export function AboutStory() {
  return (
    <section className={styles.section}>
      <div className={styles.text}>
        <h2 className={styles.title}>Suqasa – your ideal property app</h2>
        <p>
          Founded in 2024, Suqasa set out to simplify the property search in Kenya. Our platform
          connects people looking for a home with a wide range of properties, from cosy apartments
          to spacious villas, across every region of the country.
        </p>
        <p>
          Detailed listings, useful filters and up-to-date availability help you find the right home
          quickly, while landlords get the tools to manage tenants, rent and maintenance in one
          place.
        </p>
      </div>
      <div className={styles.imageWrap}>
        <Image
          src={IMAGES.pool}
          placeholder="blur"
          alt="A residential pool at a Suqasa property"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className={styles.image}
        />
      </div>
    </section>
  );
}
