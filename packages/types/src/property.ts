import type { Id, IsoDateTime, Money, Page, PageQuery } from './common';
import type { UserContact } from './user';

/** Kinds of property that can be listed. */
export type PropertyType = 'apartment' | 'house' | 'villa' | 'condo' | 'studio';

/** Availability state of a property. */
export type PropertyStatus = 'available' | 'occupied' | 'under_maintenance' | 'unlisted';

/** An image attached to a property. */
export interface PropertyImage {
  url: string;
  position: number;
}

/** Public listing data. */
export interface PropertySummary {
  id: Id;
  title: string;
  description: string;
  property_type: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  size_sqm: number;
  monthly_rent: Money;
  address_line: string;
  city: string;
  latitude: string | null;
  longitude: string | null;
  images: PropertyImage[];
  created_at: IsoDateTime;
}

/** Listing with the landlord's contact details. */
export interface PropertyDetail extends PropertySummary {
  landlord: UserContact;
}

/** Fields used to create a listing. */
export interface PropertyCreate {
  title: string;
  description: string;
  property_type: PropertyType;
  status?: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  size_sqm: number;
  monthly_rent: Money;
  address_line: string;
  city: string;
  latitude?: string | null;
  longitude?: string | null;
  image_urls?: string[];
}

/** Partial listing update. */
export type PropertyUpdate = Partial<PropertyCreate>;

/** Public search criteria. */
export interface PropertySearch extends PageQuery {
  city?: string;
  property_type?: PropertyType;
  min_bedrooms?: number;
  min_rent?: Money;
  max_rent?: Money;
  search?: string;
}

/** A page of listings. */
export type PropertyPage = Page<PropertySummary>;
