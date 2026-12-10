import { toUserMessage } from '@suqasa/api-client';
import type { PropertyPage } from '@suqasa/types';
import { Alert } from '@suqasa/ui';
import type { Metadata } from 'next';

import { IMAGES } from '@/assets/images';
import { PageHero } from '@/components/PageHero';
import { PropertyGrid } from '@/components/PropertyGrid';
import { PropertyMap, toMapPins } from '@/components/PropertyMap';
import { PropertySearchForm } from '@/components/PropertySearchForm';
import { serverApi } from '@/lib/api';
import { parsePropertySearch, type RawSearchParams } from '@/lib/property-search';

import styles from './page.module.css';

export const metadata: Metadata = { title: 'Properties' };

/** Props for {@link PropertiesPage}. */
interface PropertiesPageProps {
  searchParams: Promise<RawSearchParams>;
}

/**
 * Load search results, turning failures into a message instead of a crash.
 * @param search Validated criteria.
 * @returns Results or an error message.
 */
async function loadResults(search: ReturnType<typeof parsePropertySearch>) {
  try {
    return { page: await serverApi().properties.search(search), error: null };
  } catch (error) {
    const empty: PropertyPage = { items: [], meta: { total: 0, offset: 0, limit: 0 } };
    return { page: empty, error: toUserMessage(error) };
  }
}

/**
 * Property search page. Filters come from the URL so results are shareable.
 * @param props Route props containing the query string.
 * @returns The page.
 */
export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const search = parsePropertySearch(await searchParams);
  const { page, error } = await loadResults(search);
  return (
    <>
      <PageHero title="Properties" image={IMAGES.propertiesHero} />
      <div className={styles.layout}>
        <PropertySearchForm initial={search} />
        {error ? <Alert tone="error">{error}</Alert> : null}
        <PropertyMap pins={toMapPins(page.items)} />
        <PropertyGrid listings={page.items} total={page.meta.total} />
      </div>
    </>
  );
}
