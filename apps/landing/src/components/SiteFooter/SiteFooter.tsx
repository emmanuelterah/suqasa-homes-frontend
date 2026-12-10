import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BsHouseCheck } from 'react-icons/bs';
import { HiArrowRight, HiArrowUp } from 'react-icons/hi2';
import { MdAccessTime, MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

import { IMAGES } from '@/assets/images';
import { COMPANY, HELPFUL_LINKS, NAV_LINKS, POPULAR_CITIES, type NavLink } from '@/content/site';

import styles from './SiteFooter.module.css';

const FOOTER_CITY_COUNT = 5;

/** Searches for the most popular cities, linked straight to filtered results. */
const CITY_LINKS: NavLink[] = POPULAR_CITIES.slice(0, FOOTER_CITY_COUNT).map((city) => ({
  href: `/properties?city=${encodeURIComponent(city)}`,
  label: `Homes in ${city}`,
}));

/**
 * Render one titled list of footer links.
 * @param props Column title and its links.
 * @returns The link column.
 */
function LinkColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav className={styles.column} aria-label={title}>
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
    </nav>
  );
}

/** Props for {@link ContactItem}. */
interface ContactItemProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  href?: string;
}

/**
 * One contact detail with an icon chip, a small label and its value. Phone and
 * email render as links so they open the dialler or mail app.
 * @param props Icon, label, value and optional link target.
 * @returns The contact row.
 */
function ContactItem({ icon, label, children, href }: ContactItemProps) {
  const content = (
    <>
      <span className={styles.contactIcon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.contactText}>
        <span className={styles.contactLabel}>{label}</span>
        <span className={styles.contactValue}>{children}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} className={`${styles.contact} ${styles.contactLink}`}>
          {content}
        </a>
      ) : (
        <div className={styles.contact}>{content}</div>
      )}
    </li>
  );
}

/**
 * Site-wide footer. A photo-backed call to action straddles the edge between
 * the page and the footer, followed by the brand and contact details, link
 * columns with quick city searches, and a closing bar.
 * @returns The footer.
 */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ctaWrap}>
        <section className={styles.cta} aria-labelledby="footer-cta-title">
          <Image
            src={IMAGES.pool}
            alt=""
            fill
            placeholder="blur"
            sizes="(max-width: 1200px) 100vw, 1200px"
            className={styles.ctaImage}
          />
          <div className={styles.ctaContent}>
            <h2 id="footer-cta-title" className={styles.ctaTitle}>
              Find a place that feels like home
            </h2>
            <p className={styles.ctaText}>
              Browse verified rentals across Kenya, or list your property and reach tenants today.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/properties" className={styles.ctaPrimary}>
                Browse homes
                <HiArrowRight aria-hidden="true" />
              </Link>
              <a href="/register" className={styles.ctaSecondary}>
                List a property
              </a>
            </div>
          </div>
        </section>
      </div>

      <div className={styles.main}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            <div className={styles.brand}>
              <Link href="/" className={styles.logo}>
                <BsHouseCheck className={styles.logoIcon} aria-hidden="true" />
                {COMPANY.name}
              </Link>
              <p className={styles.tagline}>
                {COMPANY.tagline}. Find, rent and manage homes across Kenya, all in one place.
              </p>
              <ul className={styles.contacts}>
                <ContactItem
                  icon={<MdPhone />}
                  label="Call us"
                  href={`tel:${COMPANY.phone.replaceAll(' ', '')}`}
                >
                  {COMPANY.phone}
                </ContactItem>
                <ContactItem icon={<MdEmail />} label="Email" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </ContactItem>
                <ContactItem icon={<MdLocationOn />} label="Visit">
                  <address className={styles.address}>{COMPANY.addressLines.join(', ')}</address>
                </ContactItem>
                <ContactItem icon={<MdAccessTime />} label="Open">
                  {COMPANY.hours}
                </ContactItem>
              </ul>
            </div>
            <LinkColumn title="Explore" links={NAV_LINKS} />
            <LinkColumn title="Popular cities" links={CITY_LINKS} />
            <LinkColumn title="Help" links={HELPFUL_LINKS} />
          </div>

          <div className={styles.bottom}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            </p>
            <a href="#main" className={styles.top}>
              Back to top
              <span className={styles.topIcon} aria-hidden="true">
                <HiArrowUp />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
