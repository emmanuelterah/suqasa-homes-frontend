import { poppins } from '@suqasa/ui/fonts';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { NAV_LINKS } from '@/content/site';
import { portalUrl } from '@/lib/env';

import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Suqasa Homes', template: '%s | Suqasa Homes' },
  description: 'Find, rent and manage homes across Kenya.',
};

/**
 * Root layout for the public site. Rendering waits for a request so
 * environment variables are read at runtime, letting one image serve any
 * environment.
 * ``suppressHydrationWarning`` on ``<html>`` ignores attributes that browser
 * extensions inject before React hydrates; it applies to that element only.
 * @param props Page content.
 * @returns The HTML document.
 */
export default async function RootLayout({ children }: { children: ReactNode }) {
  await connection();
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>
        <SiteHeader links={NAV_LINKS} portalUrl={portalUrl()} />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
