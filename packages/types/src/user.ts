import type { Id, IsoDateTime, Page } from './common';

/** Roles that determine what a user may do. */
export type UserRole = 'tenant' | 'landlord' | 'admin';

/** Roles a visitor may choose when signing up. */
export type SelfServiceRole = Exclude<UserRole, 'admin'>;

/** Minimal public view of a user. */
export interface UserPublic {
  id: Id;
  username: string;
}

/** User view including contact details. */
export interface UserContact extends UserPublic {
  email: string;
  phone: string;
}

/** The signed-in user's own profile. */
export interface UserProfile extends UserContact {
  role: UserRole;
  is_verified: boolean;
  bio: string | null;
  avatar_url: string | null;
  created_at: IsoDateTime;
}

/** Administrative account view. */
export interface UserAdminView extends UserProfile {
  is_active: boolean;
}

/** Fields a user may change on their own profile. */
export interface UserProfileUpdate {
  phone?: string;
  bio?: string | null;
  avatar_url?: string | null;
}

/** A page of accounts. */
export type UserPage = Page<UserAdminView>;
