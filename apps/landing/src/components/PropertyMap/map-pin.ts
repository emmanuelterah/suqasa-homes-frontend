import type { PropertySummary } from '@suqasa/types';

/** The minimum data needed to plot a listing on the map. */
export interface MapPin {
  id: string;
  title: string;
  rent: string;
  latitude: number;
  longitude: number;
}

/**
 * Convert listings into map pins, dropping any without coordinates.
 * @param listings Listings from the API.
 * @returns Plottable pins.
 */
export function toMapPins(listings: PropertySummary[]): MapPin[] {
  return listings.flatMap((listing) => {
    const latitude = Number.parseFloat(listing.latitude ?? '');
    const longitude = Number.parseFloat(listing.longitude ?? '');
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return [];
    }
    return [
      { id: listing.id, title: listing.title, rent: listing.monthly_rent, latitude, longitude },
    ];
  });
}
