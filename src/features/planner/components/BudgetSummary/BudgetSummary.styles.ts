import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, colors, sizes } = theme;
  return StyleSheet.create({
    root: { gap: spacing.md },
    total: { gap: spacing.xxs },
    rows: {
      gap: spacing.xs,
      paddingTop: spacing.md,
      borderTopWidth: sizes.borderWidth,
      borderTopColor: colors.border,
    },
    row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
    fit: { gap: spacing.sm },
    fitTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  });
}
