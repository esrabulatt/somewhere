import { useTranslation } from 'react-i18next';

import { DEFAULT_LANGUAGE, isSupportedLanguage } from '@/shared/constants';

import type { Language } from '@/shared/constants';

/** The language on screen, which the server's emails should also use. */
export function useAppLanguage(): Language {
  const { language } = useTranslation().i18n;
  return isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE;
}
