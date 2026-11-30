import { useId, type SelectHTMLAttributes } from 'react';

import styles from './SelectField.module.css';

/** One option in a {@link SelectField}. */
export interface SelectOption {
  value: string;
  label: string;
}

/** Props for {@link SelectField}. */
export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  placeholder?: string;
}

/**
 * Labelled select input.
 * @param props Select props plus label, options and placeholder.
 * @returns The field.
 */
export function SelectField({ label, options, placeholder, id, ...rest }: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={selectId}>
        {label}
      </label>
      <select id={selectId} className={styles.select} {...rest}>
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
