import { useCallback } from 'react';

import { useTranslation } from 'react-i18next';

import { DEFAULT_LANGUAGE } from '@/shared/constants';
import { logger } from '@/shared/utils';

import { CONTENT_NAMESPACE, i18next } from './i18n';

function readContent(language: string, key: string): string | null {
  const value: unknown = i18next.getResource(language, CONTENT_NAMESPACE, key);
  return typeof value === 'string' ? value : null;
}

/** True when `key` has text in the given language (no fallback). */
export function hasContentTranslation(key: string, language: string): boolean {
  return readContent(language, key) !== null;
}

/**
 * Resolves a catalogue content key. Keys come from data at runtime, so they cannot go
 * through the typed `t()`. Falls back to Turkish, then to the key itself (tests make sure
 * the shipped catalogue never hits that last case).
 */
export function translateContent(key: string, language: string = i18next.language): string {
  const text = readContent(language, key) ?? readContent(DEFAULT_LANGUAGE, key);
  if (text === null) {
    logger.warn(`Missing content translation: ${key}`);
    return key;
  }
  return text;
}

/** `translateContent` bound to the active language; re-renders when the language changes. */
export function useContentTranslation(): (key: string) => string {
  const { i18n } = useTranslation();
  const language = i18n.language;
  return useCallback((key: string) => translateContent(key, language), [language]);
}
