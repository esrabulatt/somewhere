import { getDeviceLanguage, i18next, initI18n, resolveLanguage } from '@/lib/i18n';

import type { Locale } from 'expo-localization';

function locales(...codes: (string | null)[]): Locale[] {
  return codes.map((languageCode) => ({
    languageCode,
    languageTag: languageCode ?? 'und',
    regionCode: null,
    currencyCode: null,
    currencySymbol: null,
    decimalSeparator: '.',
    digitGroupingSeparator: ',',
    textDirection: 'ltr',
    measurementSystem: 'metric',
    temperatureUnit: 'celsius',
    languageCurrencyCode: null,
    languageCurrencySymbol: null,
    languageRegionCode: null,
    languageScriptCode: null,
  }));
}

describe('getDeviceLanguage', () => {
  it('picks the first supported device language', () => {
    expect(getDeviceLanguage(locales('de', 'en', 'tr'))).toBe('en');
  });

  it('falls back to Turkish when nothing is supported', () => {
    expect(getDeviceLanguage(locales('de', null))).toBe('tr');
  });
});

describe('resolveLanguage', () => {
  it('prefers the saved language over the device', () => {
    expect(resolveLanguage('tr', locales('en'))).toBe('tr');
    expect(resolveLanguage(null, locales('en'))).toBe('en');
  });
});

describe('device defaults', () => {
  it('reads the device locales when none are passed', () => {
    expect(['tr', 'en']).toContain(getDeviceLanguage());
    expect(['tr', 'en']).toContain(resolveLanguage(null));
  });
});

describe('initI18n', () => {
  afterEach(async () => {
    await initI18n('tr');
  });

  it('switches the language of the initialised instance', async () => {
    await initI18n('en');
    expect(i18next.language).toBe('en');
    expect(i18next.t('common.actions.retry')).toBe('Try again');
  });
});
