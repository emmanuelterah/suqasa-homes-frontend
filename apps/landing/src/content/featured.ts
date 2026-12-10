import type { StaticImageData } from 'next/image';

import { IMAGES } from '@/assets/images';

/** A featured neighbourhood on the home page. */
export interface FeaturedArea {
  id: string;
  image: StaticImageData;
  title: string;
  city: string;
}

/** A highlighted rental offer on the home page. */
export interface FeaturedOffer {
  id: string;
  image: StaticImageData;
  title: string;
  city: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
}

/** Neighbourhoods promoted on the home page. */
export const FEATURED_AREAS: FeaturedArea[] = [
  { id: 'nakuru', image: IMAGES.nairobi1, title: 'Lake Nakuru', city: 'Nakuru' },
  { id: 'nairobi', image: IMAGES.city1, title: 'Green city in the sun', city: 'Nairobi' },
  { id: 'nyeri', image: IMAGES.city2, title: 'Leafy suburbs', city: 'Nyeri' },
  { id: 'uptown', image: IMAGES.city3, title: 'Uptown markets', city: 'Nairobi' },
];

/** Offers promoted on the home page. */
export const FEATURED_OFFERS: FeaturedOffer[] = [
  {
    id: 'kilimani',
    image: IMAGES.city4,
    title: 'Kilimani apartment',
    city: 'Nairobi',
    rent: 55000,
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: 'westlands',
    image: IMAGES.city1,
    title: 'Westlands studio',
    city: 'Nairobi',
    rent: 28000,
    bedrooms: 1,
    bathrooms: 1,
  },
  {
    id: 'milimani',
    image: IMAGES.city2,
    title: 'Milimani family home',
    city: 'Nakuru',
    rent: 65000,
    bedrooms: 3,
    bathrooms: 2,
  },
];
