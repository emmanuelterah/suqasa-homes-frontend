import type { ReactNode } from 'react';
import {
  HiArrowUpRight,
  HiOutlineClock,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlinePhone,
} from 'react-icons/hi2';

import { COMPANY } from '@/content/site';

import styles from './ContactDetails.module.css';

const MAPS_SEARCH_URL = 'https://www.google.com/maps/search/?api=1&query=';

/** One contact method shown as a row. */
interface ContactRow {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  /** Where the row leads; rows without one are information only. */
  href?: string;
  /** Short verb shown at the trailing edge of an actionable row. */
  action?: string;
  external?: boolean;
}

const ROWS: ContactRow[] = [
  {
    icon: <HiOutlinePhone />,
    label: 'Call us',
    value: COMPANY.phone,
    href: `tel:${COMPANY.phone.replaceAll(' ', '')}`,
    action: 'Call',
  },
  {
    icon: <HiOutlineEnvelope />,
    label: 'Email',
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    action: 'Email',
  },
  {
    icon: <HiOutlineMapPin />,
    label: 'Visit our office',
    value: <address className={styles.address}>{COMPANY.addressLines.join(', ')}</address>,
    href: `${MAPS_SEARCH_URL}${encodeURIComponent(COMPANY.addressLines.join(', '))}`,
    action: 'Directions',
    external: true,
  },
  {
    icon: <HiOutlineClock />,
    label: 'Opening hours',
    value: COMPANY.hours,
  },
];

/**
 * Contact methods for the Contact page as one grouped panel. Calling,
 * emailing and getting directions are whole-row actions with a visible verb;
 * opening hours are information only.
 * @returns The contact details panel.
 */
export function ContactDetails() {
  return (
    <section className={styles.panel} aria-labelledby="contact-details-title">
      <div className={styles.intro}>
        <h2 id="contact-details-title" className={styles.title}>
          Get in touch with us
        </h2>
        <p className={styles.lead}>
          Whether you are looking to rent, list or invest, our team is here to guide you every step
          of the way.
        </p>
      </div>
      <ul className={styles.list}>
        {ROWS.map((row) => {
          const content = (
            <>
              <span className={styles.icon} aria-hidden="true">
                {row.icon}
              </span>
              <span className={styles.text}>
                <span className={styles.label}>{row.label}</span>
                <span className={styles.value}>{row.value}</span>
              </span>
              {row.action ? (
                <span className={styles.action}>
                  {row.action}
                  <HiArrowUpRight aria-hidden="true" />
                </span>
              ) : null}
            </>
          );
          return (
            <li key={row.label} className={styles.item}>
              {row.href ? (
                <a
                  href={row.href}
                  className={`${styles.row} ${styles.link}`}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {content}
                  {row.external ? (
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  ) : null}
                </a>
              ) : (
                <div className={styles.row}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
