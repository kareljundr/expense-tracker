const chfFormatter = new Intl.NumberFormat('en-CH', {
  style: 'currency',
  currency: 'CHF',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const chfCompactFormatter = new Intl.NumberFormat('en-CH', {
  style: 'currency',
  currency: 'CHF',
  maximumFractionDigits: 0,
});

/**
 * Formats an amount in Swiss Francs (CHF).
 */
export function formatCHF(amount: number, compact = false): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return compact
    ? chfCompactFormatter.format(safeAmount)
    : chfFormatter.format(safeAmount);
}

/**
 * Formats an ISO YYYY-MM-DD date string into a readable English label.
 */
export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Formats a YYYY-MM month key into "December 2026" or short "Dec 26".
 */
export function formatMonthLabel(monthKey: string, short = false): string {
  if (monthKey === 'all') {
    return 'All Months';
  }
  const [yearStr, monthStr] = monthKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  if (!year || !month) {
    return monthKey;
  }
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat('en-US', {
    month: short ? 'short' : 'long',
    year: short ? '2-digit' : 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Extracts YYYY-MM from an ISO date string YYYY-MM-DD.
 */
export function getMonthKey(isoDate: string): string {
  return isoDate.slice(0, 7);
}
