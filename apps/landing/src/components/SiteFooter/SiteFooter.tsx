import Link from 'next/link';
import { BsHouseCheck } from 'react-icons/bs';

import { COMPANY, HELPFUL_LINKS, NAV_LINKS, type NavLink } from '@/content/site';

import styles from './SiteFooter.module.css';

/**
 * Render one titled list of footer links.
 * @param props Column title and its links.
 * @returns The link column.
 */
function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div className={styles.column}>
      <h2 className={styles.heading}>{title}</h2>
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={`${title}-${link.href}-${link.label}`}>
            <Link href={link.href} className={styles.link}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Site-wide footer with navigation and contact details.
 * @returns The footer.
 */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.column}>
          <Link href="/" className={styles.logo}>
            <BsHouseCheck className={styles.logoIcon} aria-hidden="true" />
            {COMPANY.name}
          </Link>
          <p className={styles.tagline}>{COMPANY.tagline}</p>
        </div>
        <LinkColumn title="Information" links={NAV_LINKS} />
        <LinkColumn title="Helpful links" links={HELPFUL_LINKS} />
        <div className={styles.column}>
          <h2 className={styles.heading}>Contact us</h2>
          <a href={`tel:${COMPANY.phone.replaceAll(' ', '')}`} className={styles.link}>
            {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`} className={styles.link}>
            {COMPANY.email}
          </a>
        </div>
      </div>
      <p className={styles.copyright}>
        © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
      </p>
    </footer>
  );
}
