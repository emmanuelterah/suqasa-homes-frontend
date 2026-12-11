import { Spinner } from '@suqasa/ui';

import { IMAGES } from '@/assets/images';
import { PageHero } from '@/components/PageHero';

/**
 * Shown instantly while search results load, so the Properties tab responds
 * immediately instead of waiting on the API.
 * @returns The loading view.
 */
export default function Loading() {
  return (
    <>
      <PageHero title="Properties" image={IMAGES.propertiesHero} />
      <Spinner label="Finding properties" />
    </>
  );
}
