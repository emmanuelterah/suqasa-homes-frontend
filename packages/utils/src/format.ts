const currencyFormatter = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en-KE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Africa/Nairobi',
});

/**
 * Format a decimal string or number as Kenyan shillings.
 * @param amount Amount as returned by the API.
 * @returns A display string such as "Ksh 45,000".
 */
export function formatKsh(amount: string | number): string {
  const value = typeof amount === 'number' ? amount : Number.parseFloat(amount);
  return Number.isFinite(value) ? currencyFormatter.format(value) : '—';
}

/**
 * Format an ISO date or timestamp for display in Nairobi time.
 * @param value ISO 8601 string.
 * @returns A display string such as "5 Jan 2026".
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return '—';
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date);
}

/**
 * Turn an enum value such as "under_maintenance" into "Under maintenance".
 * @param value Raw enum value.
 * @returns Human readable label.
 */
export function humanise(value: string): string {
  const spaced = value.replaceAll('_', ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
