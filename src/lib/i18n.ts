import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import contentEn from '@/i18n/locales/content/en.json';
import contentTr from '@/i18n/locales/content/tr.json';
import en from '@/i18n/locales/en.json';
import tr from '@/i18n/locales/tr.json';
import { DEFAULT_LANGUAGE, isSupportedLanguage } from '@/shared/constants';

import type { Language } from '@/shared/constants';
import type { Locale } from 'expo-localization';

/** App-wide i18next instance; `initReactI18next` makes it the default for useTranslation. */
export const i18next = createInstance();

/**
 * Catalogue text (vibe, city, route and experience copy) lives in its own `content`
 * namespace: data rows carry keys into it, and `translateContent` resolves them.
 */
export const CONTENT_NAMESPACE = 'content';

export const i18nResources = {
  tr: { translation: tr, [CONTENT_NAMESPACE]: contentTr },
  en: { translation: en, [CONTENT_NAMESPACE]: contentEn },
} as const;

/** First supported language among the device's preferred locales, else Turkish. */
export function getDeviceLanguage(locales: readonly Locale[] = getLocales()): Language {
  const match = locales.find((locale) => isSupportedLanguage(locale.languageCode));
  const code = match?.languageCode;
  return isSupportedLanguage(code) ? code : DEFAULT_LANGUAGE;
}

export function resolveLanguage(
  preference: Language | null,
  locales: readonly Locale[] = getLocales(),
): Language {
  return preference ?? getDeviceLanguage(locales);
}

/** Initialises i18next once; safe to call again (it then only switches language). */
export async function initI18n(preference: Language | null): Promise<void> {
  const lng = resolveLanguage(preference);
  if (i18next.isInitialized) {
    await i18next.changeLanguage(lng);
    return;
  }
  await i18next.use(initReactI18next).init({
    resources: i18nResources,
    lng,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: [...Object.keys(i18nResources)],
    ns: ['translation', CONTENT_NAMESPACE],
    interpolation: { escapeValue: false },
    returnNull: false,
  });
}
