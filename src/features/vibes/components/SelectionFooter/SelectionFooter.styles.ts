import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes } = theme;
  return StyleSheet.create({
    root: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      gap: spacing.sm,
      borderTopWidth: sizes.borderWidth,
      borderTopColor: colors.border,
      backgroundColor: colors.surface,
    },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  });
}
