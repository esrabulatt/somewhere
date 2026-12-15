import { useCallback } from 'react';

import { useRouter } from 'expo-router';

import { ROUTES } from '@/shared/constants';

import type { Href } from 'expo-router';

/**
 * A back handler that never leaves the user stuck: it goes back when there is a screen to
 * return to, and otherwise (a screen opened from a link or restored after a reload) moves to
 * `fallback`, the recommendations by default.
 */
export function useGoBack(fallback: Href = ROUTES.explore) {
  const router = useRouter();
  return useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallback);
    }
  }, [router, fallback]);
}
