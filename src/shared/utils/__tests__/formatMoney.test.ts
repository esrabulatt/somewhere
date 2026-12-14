import { formatAmount, formatMoney, parseAmount } from '../formatMoney';

describe('money formatting', () => {
  it('writes whole lira with the reader’s grouping', () => {
    expect(formatMoney(20000, 'tr')).toMatch(/^₺20\.000$/);
    expect(formatMoney(20000, 'en')).toMatch(/20,000/);
    expect(formatAmount(1234567, 'tr')).toBe('1.234.567');
  });

  it('reads only the digits of what was typed', () => {
    expect(parseAmount('20.000 ₺')).toBe(20000);
    expect(parseAmount('')).toBeUndefined();
    expect(parseAmount('abc')).toBeUndefined();
  });
});
