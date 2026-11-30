import { PROPERTY_TYPES, type PropertySearch, type PropertyType } from '@suqasa/types';

/** Raw query string values as Next.js provides them. */
export type RawSearchParams = Record<string, string | string[] | undefined>;

const MAX_TEXT_LENGTH = 100;
const MONEY_PATTERN = /^\d{1,10}(\.\d{1,2})?$/;

/**
 * Read one query value as trimmed, length-limited text.
 * @param value Raw value.
 * @returns The text, or undefined when empty.
 */
function text(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim().slice(0, MAX_TEXT_LENGTH);
  return trimmed ? trimmed : undefined;
}

/**
 * Read a query value as a non-negative amount.
 * @param value Raw value.
 * @returns The amount, or undefined when absent or malformed.
 */
function money(value: string | string[] | undefined): string | undefined {
  const raw = text(value);
  return raw && MONEY_PATTERN.test(raw) && Number(raw) > 0 ? raw : undefined;
}

/**
 * Read a query value as a property type.
 * @param value Raw value.
 * @returns The property type, or undefined when it is not recognised.
 */
function propertyType(value: string | string[] | undefined): PropertyType | undefined {
  const raw = text(value);
  return PROPERTY_TYPES.find((type) => type === raw);
}

/**
 * Read a query value as a small whole number.
 * @param value Raw value.
 * @returns The number, or undefined when absent or malformed.
 */
function bedrooms(value: string | string[] | undefined): number | undefined {
  const parsed = Number.parseInt(text(value) ?? '', 10);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= 50 ? parsed : undefined;
}

/**
 * Convert untrusted query parameters into validated search criteria.
 * @param params Query parameters from the page URL.
 * @returns Criteria safe to send to the API.
 */
export function parsePropertySearch(params: RawSearchParams): PropertySearch {
  return {
    search: text(params.search),
    city: text(params.city),
    property_type: propertyType(params.property_type),
    min_bedrooms: bedrooms(params.min_bedrooms),
    min_rent: money(params.min_rent),
    max_rent: money(params.max_rent),
    limit: 24,
  };
}
