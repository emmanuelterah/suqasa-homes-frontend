/** A navigation link. */
export interface NavLink {
  href: string;
  label: string;
}

/** Company details shown across the site. */
export const COMPANY = {
  name: 'Suqasa',
  tagline: 'Your ideal property app',
  phone: '+444 565 6654',
  email: 'suqasaproperties@gmail.com',
  addressLines: ['234 Ngong Road', 'Nairobi, Kenya'],
  hours: 'Mon – Fri, 8:00 – 22:00',
} as const;

/** Primary navigation. */
export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/properties', label: 'Properties' },
  { href: '/contact', label: 'Contact' },
];

/** Secondary links shown in the footer. */
export const HELPFUL_LINKS: NavLink[] = [
  { href: '/properties', label: 'Find a home' },
  { href: '/contact', label: 'Support' },
  { href: '/about', label: 'Our mission' },
];

/** Cities people search most, offered as quick picks in search and the footer. */
export const POPULAR_CITIES = [
  'Nairobi',
  'Mombasa',
  'Kisumu',
  'Nakuru',
  'Eldoret',
  'Nyeri',
  'Thika',
] as const;
