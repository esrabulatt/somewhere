import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes } = theme;
  return StyleSheet.create({
    content: { padding: spacing.lg, gap: spacing.xl },
    footer: {
      flexDirection: 'row',
      gap: spacing.md,
      padding: spacing.lg,
      borderTopWidth: sizes.borderWidth,
      borderTopColor: colors.border,
    },
    grow: { flex: 1 },
  });
}
