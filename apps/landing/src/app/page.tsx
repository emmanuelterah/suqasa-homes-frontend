import { FeaturedAreas } from '@/components/FeaturedAreas';
import { FeaturedOffers } from '@/components/FeaturedOffers';
import { HomeHero } from '@/components/HomeHero';
import { PropertySearchForm } from '@/components/PropertySearchForm';
import { FEATURED_AREAS, FEATURED_OFFERS } from '@/content/featured';

/**
 * Home page.
 * @returns The page.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero>
        <PropertySearchForm variant="hero" />
      </HomeHero>
      <FeaturedAreas areas={FEATURED_AREAS} />
      <FeaturedOffers offers={FEATURED_OFFERS} />
    </>
  );
}
