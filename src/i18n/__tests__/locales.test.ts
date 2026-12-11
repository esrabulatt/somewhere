import en from '@/i18n/locales/en.json';
import tr from '@/i18n/locales/tr.json';

function flattenKeys(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) {
    return [prefix];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('locale files', () => {
  it('have exactly the same keys in Turkish and English', () => {
    expect(flattenKeys(en).sort()).toEqual(flattenKeys(tr).sort());
  });

  it('contain no empty translations', () => {
    const values = (obj: unknown): unknown[] =>
      typeof obj === 'object' && obj !== null ? Object.values(obj).flatMap(values) : [obj];
    for (const value of [...values(tr), ...values(en)]) {
      expect(typeof value === 'string' && value.trim().length > 0).toBe(true);
    }
  });
});
