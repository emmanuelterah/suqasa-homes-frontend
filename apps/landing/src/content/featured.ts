/** A featured neighbourhood on the home page. */
export interface FeaturedArea {
  id: string;
  image: string;
  title: string;
  city: string;
}

/** A highlighted rental offer on the home page. */
export interface FeaturedOffer {
  id: string;
  image: string;
  title: string;
  city: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
}

/** Neighbourhoods promoted on the home page. */
export const FEATURED_AREAS: FeaturedArea[] = [
  { id: 'nakuru', image: '/images/nairobi1.jpg', title: 'Lake Nakuru', city: 'Nakuru' },
  { id: 'nairobi', image: '/images/city1.jpg', title: 'Green city in the sun', city: 'Nairobi' },
  { id: 'nyeri', image: '/images/city2.jpg', title: 'Leafy suburbs', city: 'Nyeri' },
  { id: 'uptown', image: '/images/city3.jpg', title: 'Uptown markets', city: 'Nairobi' },
];

/** Offers promoted on the home page. */
export const FEATURED_OFFERS: FeaturedOffer[] = [
  {
    id: 'kilimani',
    image: '/images/city4.jpg',
    title: 'Kilimani apartment',
    city: 'Nairobi',
    rent: 55000,
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: 'westlands',
    image: '/images/city1.jpg',
    title: 'Westlands studio',
    city: 'Nairobi',
    rent: 28000,
    bedrooms: 1,
    bathrooms: 1,
  },
  {
    id: 'milimani',
    image: '/images/city2.jpg',
    title: 'Milimani family home',
    city: 'Nakuru',
    rent: 65000,
    bedrooms: 3,
    bathrooms: 2,
  },
];
