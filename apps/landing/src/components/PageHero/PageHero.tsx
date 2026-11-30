import Image from 'next/image';

import styles from './PageHero.module.css';

/** Props for {@link PageHero}. */
export interface PageHeroProps {
  title: string;
  image: string;
  subtitle?: string;
}

/**
 * Darkened full-width banner with a page title.
 * @param props Title, background image path and optional subtitle.
 * @returns The banner.
 */
export function PageHero({ title, image, subtitle }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <Image src={image} alt="" fill priority sizes="100vw" className={styles.image} />
      <div className={styles.text}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
    </section>
  );
}
