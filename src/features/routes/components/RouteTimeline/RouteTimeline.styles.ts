import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, motion } = theme;
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.md, minHeight: sizes.touchTarget },
    pressed: { opacity: motion.pressedOpacity },
    time: { width: sizes.touchTarget + spacing.md, paddingTop: spacing.xxs },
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
