import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  return StyleSheet.create({
    base: { backgroundColor: theme.colors.skeleton, overflow: 'hidden' },
  });
}

/** Lowest opacity reached by the pulse animation. */
export const SKELETON_MIN_OPACITY = 0.45;
