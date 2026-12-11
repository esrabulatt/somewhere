import { act, renderHook } from '@testing-library/react-native';

import {
  CONTENT_NAMESPACE,
  hasContentTranslation,
  i18next,
  translateContent,
  useContentTranslation,
} from '@/lib';

afterEach(async () => {
  await i18next.changeLanguage('tr');
});

describe('translateContent', () => {
  it('reads catalogue text in the requested language', () => {
    expect(translateContent('vibes.sea.title', 'tr')).toBe('Deniz ve plaj');
    expect(translateContent('vibes.sea.title', 'en')).toBe('Sea & beaches');
  });

  it('defaults to the active language', async () => {
    await i18next.changeLanguage('en');
    expect(translateContent('countries.me')).toBe('Montenegro');
  });

  it('falls back to Turkish, then to the key itself', () => {
    i18next.addResource('tr', CONTENT_NAMESPACE, 'test.onlyTurkish', 'Sadece Türkçe');
    expect(translateContent('test.onlyTurkish', 'en')).toBe('Sadece Türkçe');
    expect(translateContent('test.missing', 'en')).toBe('test.missing');
  });
});

describe('hasContentTranslation', () => {
  it('does not apply the fallback', () => {
    i18next.addResource('tr', CONTENT_NAMESPACE, 'test.trOnly', 'Var');
    expect(hasContentTranslation('test.trOnly', 'tr')).toBe(true);
    expect(hasContentTranslation('test.trOnly', 'en')).toBe(false);
  });
});

describe('useContentTranslation', () => {
  it('follows language changes', async () => {
    const { result } = await renderHook(() => useContentTranslation());
    expect(result.current('vibes.food.title')).toBe('Gastronomi');
    await act(async () => {
      await i18next.changeLanguage('en');
    });
    expect(result.current('vibes.food.title')).toBe('Food & drink');
  });
});
