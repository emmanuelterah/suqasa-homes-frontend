import type { Metadata } from 'next';

import { AboutStory } from '@/components/AboutStory';
import { MissionStatement } from '@/components/MissionStatement';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = { title: 'About' };

/**
 * About page.
 * @returns The page.
 */
export default function AboutPage() {
  return (
    <>
      <PageHero title="About" image="/images/about-hero.jpg" />
      <AboutStory />
      <MissionStatement />
    </>
  );
}
