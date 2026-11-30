import type { Metadata } from 'next';

import { Overview } from '@/features/dashboard/components/Overview';

export const metadata: Metadata = { title: 'Overview' };

/**
 * Dashboard overview page.
 * @returns The page.
 */
export default function Page() {
  return <Overview />;
}
