import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes, colors } = theme;
  return StyleSheet.create({
    root: { gap: spacing.md },
    routes: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    day: { gap: spacing.md },
    part: {
      gap: spacing.xs,
      paddingTop: spacing.sm,
      borderTopWidth: sizes.borderWidth,
      borderTopColor: colors.border,
    },
    stop: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    time: { width: sizes.touchTarget, paddingTop: spacing.xxs },
    stopBody: { flex: 1, gap: spacing.xxs, paddingTop: spacing.xxs },
    removed: { gap: spacing.sm },
    removedChips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
