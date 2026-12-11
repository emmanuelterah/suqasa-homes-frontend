import { poppins } from '@suqasa/ui/fonts';
import type { Metadata } from 'next';
import { ViewTransition, type ReactNode } from 'react';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { NAV_LINKS } from '@/content/site';

import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Suqasa Homes', template: '%s | Suqasa Homes' },
  description: 'Find, rent and manage homes across Kenya.',
};

/**
 * Root layout for the public site. It reads no request data, so marketing
 * pages are rendered statically and prefetched in full for instant navigation.
 * Page content is wrapped in a ``ViewTransition`` so route changes cross-fade
 * while the header and footer stay put.
 * ``suppressHydrationWarning`` on ``<html>`` ignores attributes that browser
 * extensions inject before React hydrates; it applies to that element only.
 * @param props Page content.
 * @returns The HTML document.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={poppins.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader links={NAV_LINKS} />
        <ViewTransition>
          <main id="main">{children}</main>
        </ViewTransition>
        <SiteFooter />
      </body>
    </html>
  );
}
