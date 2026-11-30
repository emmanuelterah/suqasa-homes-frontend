/**
 * Read every text field of a submitted form as trimmed strings.
 * @param form The submitted form element.
 * @returns Field values keyed by input name.
 */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const values: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    if (typeof value === 'string') {
      values[key] = value.trim();
    }
  });
  return values;
}

/**
 * Read one required field, defaulting to an empty string.
 * @param values Values returned by {@link formValues}.
 * @param name Field name.
 * @returns The value.
 */
export function required(values: Record<string, string>, name: string): string {
  return values[name] ?? '';
}

/**
 * Read one optional field, returning undefined when blank.
 * @param values Values returned by {@link formValues}.
 * @param name Field name.
 * @returns The value or undefined.
 */
export function optional(values: Record<string, string>, name: string): string | undefined {
  const value = values[name];
  return value ? value : undefined;
}
