/** A whole-lira amount in the reader's language, e.g. "₺20.000" (tr) or "TRY 20,000" (en). */
export function formatMoney(amount: number, language: string): string {
  return new Intl.NumberFormat(language, {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** A plain grouped number for an input field, e.g. "20.000" (tr). */
export function formatAmount(amount: number, language: string): string {
  return new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(amount);
}

/** Digits typed into an amount field as a number; `undefined` when there are none. */
export function parseAmount(text: string): number | undefined {
  const digits = text.replace(/\D/g, '');
  return digits === '' ? undefined : Number(digits);
}
