import { StyleSheet } from 'react-native';

import { globeColors } from '@/theme';

import type { Theme } from '@/theme';

export const POSTER = { width: 264, minHeight: 352 } as const;
const BADGE_SIZE = 36;

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, motion } = theme;
  return StyleSheet.create({
    /** The row runs to the screen's edges, past the page's margins. */
    row: { marginHorizontal: -spacing.lg },
    rowContent: { gap: spacing.md, paddingHorizontal: spacing.lg },
    poster: {
      width: POSTER.width,
      minHeight: POSTER.minHeight,
      justifyContent: 'space-between',
      gap: spacing.xxxl,
      padding: spacing.lg,
      borderRadius: radius.xxl,
      overflow: 'hidden',
      backgroundColor: colors.surfaceMuted,
    },
    pressed: { opacity: motion.pressedOpacity, transform: [{ scale: motion.pressedScale }] },
    photo: StyleSheet.absoluteFill,
    top: { flexDirection: 'row', justifyContent: 'space-between' },
    number: {
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: globeColors.glassBorder,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: globeColors.glass,
    },
    vibe: {
      width: BADGE_SIZE,
      height: BADGE_SIZE,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: { gap: spacing.xs },
    details: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xs },
    detail: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm + spacing.xxs,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: globeColors.glassBorder,
      backgroundColor: globeColors.glass,
    },
  });
}
