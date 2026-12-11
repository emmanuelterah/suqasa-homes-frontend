import Image from 'next/image';
import type { ReactNode } from 'react';

import { IMAGES } from '@/assets/images';

import styles from './HomeHero.module.css';

/** Props for {@link HomeHero}. */
export interface HomeHeroProps {
  children: ReactNode;
}

/**
 * Home page hero with headline copy and a slot for the search form.
 * @param props The search form to render below the headline.
 * @returns The hero section.
 */
export function HomeHero({ children }: HomeHeroProps) {
  return (
    <section className={styles.hero}>
      <Image
        src={IMAGES.homeHero}
        placeholder="blur"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.content}>
        <h1 className={styles.title}>Find your next dream home</h1>
        <p className={styles.subtitle}>
          Discover your dream home with us. Whether it is a cosy apartment or a spacious family
          home, we guide you every step of the way.
        </p>
        <a href="#featured-areas" className={styles.cta}>
          Explore now
        </a>
        <div className={styles.search}>{children}</div>
      </div>
    </section>
  );
}
