import { useId, type TextareaHTMLAttributes } from 'react';

import styles from './TextAreaField.module.css';

/** Props for {@link TextAreaField}. */
export interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

/**
 * Labelled multi-line text input.
 * @param props Textarea props plus label.
 * @returns The field.
 */
export function TextAreaField({ label, id, rows = 4, ...rest }: TextAreaFieldProps) {
  const generatedId = useId();
  const areaId = id ?? generatedId;
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={areaId}>
        {label}
      </label>
      <textarea id={areaId} rows={rows} className={styles.textarea} {...rest} />
    </div>
  );
}
