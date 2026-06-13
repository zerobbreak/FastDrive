/**
 * South African Rand (ZAR) currency utility functions.
 * Stored in cents, formatted to Rand for display.
 */

export function formatZAR(cents: number, includeDecimals = false): string {
  const rands = cents / 100;
  // If we have cents or explicitly want decimals, display them
  if (includeDecimals || cents % 100 !== 0) {
    return `R${rands.toLocaleString('en-ZA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  // Otherwise display integer Rands (e.g. R299, R5,000)
  return `R${Math.round(rands).toLocaleString('en-ZA')}`;
}

export function parseCents(amount: string): number {
  if (!amount) return 0;
  // Strip non-numeric characters except decimal points
  const clean = amount.replace(/[^0-9.]/g, '');
  const floatVal = parseFloat(clean);
  if (isNaN(floatVal)) return 0;
  // Round to nearest cent to prevent floating point issues
  return Math.round(floatVal * 100);
}
