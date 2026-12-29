import { StyleSheet } from 'react-native';

import { clamp } from '@/shared/utils';
import { MAX_FONT_SIZE_MULTIPLIER } from '@/theme';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, motion } = theme;
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.md, minHeight: sizes.touchTarget },
    leg: { flexDirection: 'row', gap: spacing.md },
    pressed: { opacity: motion.pressedOpacity },
    rail: { alignItems: 'center', width: sizes.timelineDot },
    dot: {
      width: sizes.timelineDot,
      height: sizes.timelineDot,
      borderRadius: radius.pill,
      marginTop: spacing.xs,
      backgroundColor: colors.primary,
    },
    line: { flex: 1, width: sizes.timelineLine, backgroundColor: colors.border },
    body: { flex: 1, gap: spacing.xxs, paddingBottom: spacing.lg },
    title: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  });
}

/**
 * The time column keeps one width per timeline so the rail stays straight, and grows with
 * the system text size so a time like "09:30" never wraps.
 */
export function makeTimeStyles(theme: Theme, fontScale: number) {
  const { spacing, sizes } = theme;
  const scale = clamp(1, MAX_FONT_SIZE_MULTIPLIER, fontScale);
  const width = (sizes.touchTarget + spacing.md) * scale;
  return StyleSheet.create({
    time: { width, paddingTop: spacing.xxs },
    column: { width },
  });
}
