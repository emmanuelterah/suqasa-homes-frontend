import type { Metadata } from 'next';

import { ContactDetails } from '@/components/ContactDetails';
import { ContactForm } from '@/components/ContactForm';
import { IMAGES } from '@/assets/images';
import { PageHero } from '@/components/PageHero';

import styles from './page.module.css';

export const metadata: Metadata = { title: 'Contact' };

/**
 * Contact page.
 * @returns The page.
 */
export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" image={IMAGES.contactHero} />
      <div className={styles.layout}>
        <ContactDetails />
        <ContactForm />
      </div>
    </>
  );
}
