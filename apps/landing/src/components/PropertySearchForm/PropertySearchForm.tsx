import { PROPERTY_TYPES, type PropertySearch } from '@suqasa/types';
import { humanise } from '@suqasa/utils';
import Link from 'next/link';
import { HiMagnifyingGlass, HiOutlineMapPin } from 'react-icons/hi2';

import { SelectMenu, type SelectMenuOption } from '@/components/SelectMenu';
import { POPULAR_CITIES } from '@/content/site';

import styles from './PropertySearchForm.module.css';

const BEDROOM_COUNTS = [1, 2, 3, 4, 5];

/** Property type choices, labelled in title style as menu items are. */
const TYPE_OPTIONS: SelectMenuOption[] = [
  { value: '', label: 'Any Type' },
  ...PROPERTY_TYPES.map((type) => ({ value: type, label: humanise(type) })),
];

/** Minimum bedroom choices. */
const BEDROOM_OPTIONS: SelectMenuOption[] = [
  { value: '', label: 'Any' },
  ...BEDROOM_COUNTS.map((count) => ({
    value: String(count),
    label: `${count}+`,
  })),
];

/**
 * Ready-made searches shown under the hero card. They mix the most searched
 * cities with the filters people reach for first, so a common search is one tap.
 */
const POPULAR_SEARCHES: { label: string; query: Record<string, string> }[] = [
  { label: 'Nairobi', query: { city: 'Nairobi' } },
  { label: 'Mombasa', query: { city: 'Mombasa' } },
  { label: 'Kisumu', query: { city: 'Kisumu' } },
  { label: 'Studios', query: { property_type: 'studio' } },
  { label: '2+ bedrooms', query: { min_bedrooms: '2' } },
  { label: 'Under Ksh 30,000', query: { max_rent: '30000' } },
];

/** Criteria the person sets in this form; paging keys are not filters. */
const FILTER_KEYS = [
  'search',
  'city',
  'property_type',
  'min_bedrooms',
  'min_rent',
  'max_rent',
] as const satisfies readonly (keyof PropertySearch)[];

/** Props for {@link PropertySearchForm}. */
export interface PropertySearchFormProps {
  initial?: PropertySearch;
  /** ``hero`` floats the form over a photo; ``inline`` sits it on the page. */
  variant?: 'hero' | 'inline';
}

/**
 * Search card that submits as a plain GET to the properties page, so it works
 * without JavaScript and results are shareable by URL. Location comes first,
 * as on the leading property portals, and every field keeps its label above
 * its own input; on wide screens the fields line up in one row beside the
 * Search button. The city field suggests common cities, a reset link appears
 * once any filter is applied, and the hero variant adds one-tap popular
 * searches that mix cities with common filters.
 * @param props Current search values to pre-fill and the visual variant.
 * @returns The form.
 */
export function PropertySearchForm({ initial = {}, variant = 'inline' }: PropertySearchFormProps) {
  const idPrefix = `search-${variant}`;
  const hasFilters = FILTER_KEYS.some((key) => initial[key] !== undefined && initial[key] !== '');
  return (
    <form
      action="/properties"
      method="get"
      className={`${styles.form} ${styles[variant]}`}
      role="search"
      aria-label="Search properties"
    >
      <div className={styles.card}>
        <div className={styles.bar}>
          <div className={styles.fields}>
            <label className={`${styles.field} ${styles.city}`}>
              <span className={styles.label}>City</span>
              <span className={styles.control}>
                <HiOutlineMapPin aria-hidden="true" className={styles.leadingIcon} />
                <input
                  name="city"
                  maxLength={100}
                  placeholder="Any city"
                  list="property-search-cities"
                  defaultValue={initial.city ?? ''}
                  autoComplete="address-level2"
                  className={`${styles.input} ${styles.withIcon}`}
                />
              </span>
              <datalist id="property-search-cities">
                {POPULAR_CITIES.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </label>
            <label className={`${styles.field} ${styles.keyword}`}>
              <span className={styles.label}>Keyword</span>
              <span className={styles.control}>
                <HiMagnifyingGlass aria-hidden="true" className={styles.leadingIcon} />
                <input
                  name="search"
                  type="search"
                  maxLength={100}
                  placeholder="Parking, garden, pool…"
                  defaultValue={initial.search ?? ''}
                  enterKeyHint="search"
                  autoComplete="off"
                  className={`${styles.input} ${styles.withIcon}`}
                />
              </span>
            </label>
            <div className={styles.field}>
              <label
                id={`${idPrefix}-type-label`}
                htmlFor={`${idPrefix}-type`}
                className={styles.label}
              >
                Property type
              </label>
              <span className={styles.control}>
                <SelectMenu
                  id={`${idPrefix}-type`}
                  labelId={`${idPrefix}-type-label`}
                  name="property_type"
                  options={TYPE_OPTIONS}
                  defaultValue={initial.property_type ?? ''}
                  className={`${styles.input} ${styles.select}`}
                  chevronClassName={styles.trailingIcon}
                />
              </span>
            </div>
            <div className={styles.field}>
              <label
                id={`${idPrefix}-beds-label`}
                htmlFor={`${idPrefix}-beds`}
                className={styles.label}
              >
                Bedrooms
              </label>
              <span className={styles.control}>
                <SelectMenu
                  id={`${idPrefix}-beds`}
                  labelId={`${idPrefix}-beds-label`}
                  name="min_bedrooms"
                  options={BEDROOM_OPTIONS}
                  defaultValue={
                    initial.min_bedrooms === undefined ? '' : String(initial.min_bedrooms)
                  }
                  className={`${styles.input} ${styles.select}`}
                  chevronClassName={styles.trailingIcon}
                />
              </span>
            </div>
            <label className={`${styles.field} ${styles.rent}`}>
              <span className={styles.label}>Max rent / month</span>
              <span className={styles.control}>
                <span className={styles.prefix} aria-hidden="true">
                  Ksh
                </span>
                <input
                  name="max_rent"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1000}
                  placeholder="No limit"
                  defaultValue={initial.max_rent ?? ''}
                  aria-label="Max rent per month in Kenyan shillings"
                  className={`${styles.input} ${styles.withPrefix}`}
                />
              </span>
            </label>
          </div>
          <div className={styles.footer}>
            {hasFilters ? (
              <Link href="/properties" className={styles.reset}>
                Clear filters
              </Link>
            ) : null}
            <button type="submit" className={styles.submit}>
              <HiMagnifyingGlass aria-hidden="true" />
              Search
            </button>
          </div>
        </div>
      </div>
      {variant === 'hero' ? (
        <nav className={styles.quickPicks} aria-label="Popular searches">
          <span className={styles.quickLabel}>Popular searches:</span>
          <ul className={styles.chips}>
            {POPULAR_SEARCHES.map((item) => (
              <li key={item.label}>
                <Link href={{ pathname: '/properties', query: item.query }} className={styles.chip}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </form>
  );
}
