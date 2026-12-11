import { useEffect, useState } from 'react';

import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { logger } from '@/shared/utils';
import { useSettingsHydrated, useSettingsStore } from '@/store';

import { initI18n } from '../i18n';
import { APP_FONTS } from './fonts';

/**
 * Keeps the splash screen up until fonts, persisted settings and translations are ready,
 * and keeps i18next in sync with the language setting afterwards. A font failure does
 * not block the app: it falls back to the system font.
 */
export function useAppBootstrap(): boolean {
  const [areFontsLoaded, fontError] = useFonts(APP_FONTS);
  const isHydrated = useSettingsHydrated();
  const language = useSettingsStore((state) => state.language);
  const [isI18nReady, setIsI18nReady] = useState(false);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    initI18n(language)
      .catch((error: unknown) => logger.error('i18n init failed', error))
      .finally(() => setIsI18nReady(true));
  }, [isHydrated, language]);

  useEffect(() => {
    if (fontError) {
      logger.warn('Font loading failed, using system fonts', fontError);
    }
  }, [fontError]);

  const isReady = (areFontsLoaded || fontError !== null) && isHydrated && isI18nReady;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync().catch((error: unknown) => logger.warn('hideAsync failed', error));
    }
  }, [isReady]);

  return isReady;
}
