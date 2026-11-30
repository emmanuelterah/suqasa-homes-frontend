import type { UserRole } from '@suqasa/types';
import type { IconType } from 'react-icons';
import {
  MdBuild,
  MdDashboard,
  MdDescription,
  MdEngineering,
  MdGroup,
  MdHome,
  MdPayments,
  MdPerson,
} from 'react-icons/md';

/** One entry in the dashboard sidebar. */
export interface NavItem {
  href: string;
  label: string;
  icon: IconType;
  roles: UserRole[];
}

const EVERYONE: UserRole[] = ['tenant', 'landlord', 'admin'];
const MANAGERS: UserRole[] = ['landlord', 'admin'];

/** Every dashboard section and the roles that can see it. */
export const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Overview', icon: MdDashboard, roles: EVERYONE },
  { href: '/dashboard/properties', label: 'Properties', icon: MdHome, roles: MANAGERS },
  { href: '/dashboard/leases', label: 'Leases', icon: MdDescription, roles: EVERYONE },
  { href: '/dashboard/payments', label: 'Payments', icon: MdPayments, roles: EVERYONE },
  { href: '/dashboard/maintenance', label: 'Maintenance', icon: MdBuild, roles: EVERYONE },
  { href: '/dashboard/staff', label: 'Staff', icon: MdEngineering, roles: MANAGERS },
  { href: '/dashboard/users', label: 'Users', icon: MdGroup, roles: ['admin'] },
  { href: '/dashboard/profile', label: 'Profile', icon: MdPerson, roles: EVERYONE },
];

/**
 * Filter the navigation to what a role may see.
 * @param role The signed-in user's role.
 * @returns Visible navigation items.
 */
export function navigationFor(role: UserRole): NavItem[] {
  return NAV_ITEMS.filter((item) => item.roles.includes(role));
}
