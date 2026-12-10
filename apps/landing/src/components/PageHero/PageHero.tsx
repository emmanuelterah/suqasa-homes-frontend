import Image, { type StaticImageData } from 'next/image';

import styles from './PageHero.module.css';

/** Props for {@link PageHero}. */
export interface PageHeroProps {
  title: string;
  image: StaticImageData;
  subtitle?: string;
}

/**
 * Darkened full-width banner with a page title. The dark background and blurred
 * preview keep the banner from flashing white while the photo loads.
 * @param props Title, statically imported background image and optional subtitle.
 * @returns The banner.
 */
export function PageHero({ title, image, subtitle }: PageHeroProps) {
  return (
    <section className={styles.hero} data-hero="">
      <Image
        src={image}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.text}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
    </section>
  );
}
