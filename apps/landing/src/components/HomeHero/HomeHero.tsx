import Image from 'next/image';
import type { ReactNode } from 'react';
import { HiArrowDown } from 'react-icons/hi2';

import { IMAGES } from '@/assets/images';

import styles from './HomeHero.module.css';

/** Props for {@link HomeHero}. */
export interface HomeHeroProps {
  children: ReactNode;
}

/**
 * Home page hero with headline copy. The search form docks across the hero's
 * bottom edge, half over the photo and half over the page, so it bridges the
 * hero and the sections that follow.
 * @param props The search form to render below the headline.
 * @returns The hero section.
 */
export function HomeHero({ children }: HomeHeroProps) {
  return (
    <div className={styles.wrap}>
      <section className={styles.hero} data-hero="">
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
            Whether it is a cosy apartment or a spacious family home, we guide you every step of the
            way.
          </p>
          <a href="#featured-areas" className={styles.cta}>
            Explore areas
            <HiArrowDown aria-hidden="true" />
          </a>
        </div>
      </section>
      <div className={styles.dock}>{children}</div>
    </div>
  );
}
