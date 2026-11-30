import { humanise } from './format';

/** A value/label pair for select inputs. */
export interface Option {
  value: string;
  label: string;
}

/**
 * Turn a list of enum values into select options with readable labels.
 * @param values Enum values.
 * @returns Options for a select input.
 */
export function toOptions(values: readonly string[]): Option[] {
  return values.map((value) => ({ value, label: humanise(value) }));
}
