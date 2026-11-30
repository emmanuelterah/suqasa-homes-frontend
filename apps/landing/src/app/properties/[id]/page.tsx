import { isApiError } from '@suqasa/api-client';
import type { PropertyDetail } from '@suqasa/types';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { PropertyDetails } from '@/components/PropertyDetails';
import { serverApi } from '@/lib/api';
import { portalUrl } from '@/lib/env';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NOT_FOUND_STATUS = 404;

/** Props for the property detail route. */
interface PropertyPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Load a listing once per request, mapping missing listings to a 404 page.
 * @param id Property identifier from the URL.
 * @returns The listing.
 */
const loadListing = cache(async (id: string): Promise<PropertyDetail> => {
  if (!UUID_PATTERN.test(id)) {
    notFound();
  }
  try {
    return await serverApi().properties.get(id);
  } catch (error) {
    if (isApiError(error) && error.status === NOT_FOUND_STATUS) {
      notFound();
    }
    throw error;
  }
});

/**
 * Use the listing title as the page title.
 * @param props Route props.
 * @returns Page metadata.
 */
export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const listing = await loadListing((await params).id);
  return { title: listing.title, description: listing.description.slice(0, 160) };
}

/**
 * Property detail page.
 * @param props Route props.
 * @returns The page.
 */
export default async function PropertyPage({ params }: PropertyPageProps) {
  const listing = await loadListing((await params).id);
  return <PropertyDetails listing={listing} portalUrl={portalUrl()} />;
}
