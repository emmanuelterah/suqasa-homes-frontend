import { MdAccessTime, MdEmail, MdLocationOn, MdPhone } from 'react-icons/md';

import { COMPANY } from '@/content/site';

import styles from './ContactDetails.module.css';

/**
 * Office address, phone, email and opening hours.
 * @returns The contact details panel.
 */
export function ContactDetails() {
  return (
    <section className={styles.panel}>
      <h2 className={styles.title}>Get in touch with us</h2>
      <p className={styles.lead}>
        Whether you are looking to rent, list or invest, our team is here to guide you every step of
        the way.
      </p>
      <ul className={styles.list}>
        <li>
          <MdLocationOn aria-hidden="true" className={styles.icon} />
          <address className={styles.address}>
            {COMPANY.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        </li>
        <li>
          <MdPhone aria-hidden="true" className={styles.icon} />
          <a href={`tel:${COMPANY.phone.replaceAll(' ', '')}`}>{COMPANY.phone}</a>
        </li>
        <li>
          <MdEmail aria-hidden="true" className={styles.icon} />
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </li>
        <li>
          <MdAccessTime aria-hidden="true" className={styles.icon} />
          <span>{COMPANY.hours}</span>
        </li>
      </ul>
    </section>
  );
}
