import { PROPERTY_TYPES, type PropertySearch } from '@suqasa/types';
import { humanise } from '@suqasa/utils';

import styles from './PropertySearchForm.module.css';

const BEDROOM_OPTIONS = [1, 2, 3, 4, 5];

/** Props for {@link PropertySearchForm}. */
export interface PropertySearchFormProps {
  initial?: PropertySearch;
}

/**
 * Search form that submits as a plain GET to the properties page, so it works
 * without JavaScript and results are shareable by URL.
 * @param props Current search values to pre-fill.
 * @returns The form.
 */
export function PropertySearchForm({ initial = {} }: PropertySearchFormProps) {
  return (
    <form action="/properties" method="get" className={styles.form} role="search">
      <label className={styles.field}>
        <span className={styles.label}>Keyword</span>
        <input
          name="search"
          type="search"
          maxLength={100}
          placeholder="Kilimani, garden, parking…"
          defaultValue={initial.search ?? ''}
          className={styles.input}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.label}>City</span>
        <input
          name="city"
          maxLength={100}
          placeholder="Nairobi"
          defaultValue={initial.city ?? ''}
          className={styles.input}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Property type</span>
        <select
          name="property_type"
          defaultValue={initial.property_type ?? ''}
          className={styles.input}
        >
          <option value="">Any</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {humanise(type)}
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Bedrooms</span>
        <select
          name="min_bedrooms"
          defaultValue={initial.min_bedrooms ?? ''}
          className={styles.input}
        >
          <option value="">Any</option>
          {BEDROOM_OPTIONS.map((count) => (
            <option key={count} value={count}>
              {count}+
            </option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Max rent (Ksh)</span>
        <input
          name="max_rent"
          type="number"
          min={1}
          step={1000}
          placeholder="80000"
          defaultValue={initial.max_rent ?? ''}
          className={styles.input}
        />
      </label>
      <button type="submit" className={styles.submit}>
        Search
      </button>
    </form>
  );
}
