import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const THUMB_SIZE = 28;

export function makeStyles(theme: Theme) {
  const { colors, sizes, radius, shadows } = theme;
  return StyleSheet.create({
    // Tall enough to grab, with room for the thumb at both ends.
    root: { height: sizes.touchTarget, justifyContent: 'center', marginHorizontal: THUMB_SIZE / 2 },
    track: {
      height: sizes.progressBarHeight,
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceMuted,
      overflow: 'hidden',
      pointerEvents: 'none',
    },
    fill: { height: '100%', backgroundColor: colors.primary },
    thumb: {
      position: 'absolute',
      width: THUMB_SIZE,
      height: THUMB_SIZE,
      marginLeft: -THUMB_SIZE / 2,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidthThick,
      borderColor: colors.primary,
      backgroundColor: colors.surface,
      pointerEvents: 'none',
      ...shadows.sm,
    },
  });
}
