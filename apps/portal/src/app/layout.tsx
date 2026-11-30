import { poppins } from '@suqasa/ui/fonts';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import type { ReactNode } from 'react';

import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Suqasa Operations', template: '%s | Suqasa Operations' },
  robots: { index: false, follow: false },
};

/**
 * Root layout for the operations portal. Rendering waits for a request so the
 * per-request CSP nonce from ``proxy.ts`` is applied to every script.
 * ``suppressHydrationWarning`` on ``<html>`` ignores attributes that browser
 * extensions inject before React hydrates; it applies to that element only.
 * @param props Page content.
 * @returns The HTML document.
 */
export default async function RootLayout({ children }: { children: ReactNode }) {
  await connection();
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
