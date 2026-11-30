import localFont from 'next/font/local';

/**
 * Self-hosted Poppins (SIL Open Font License, see OFL-LICENSE.txt). Serving it
 * from our own origin avoids a build-time dependency on Google Fonts and keeps
 * visitors' requests away from third parties.
 */
export const poppins = localFont({
  src: [
    { path: './poppins-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './poppins-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './poppins-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './poppins-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});
