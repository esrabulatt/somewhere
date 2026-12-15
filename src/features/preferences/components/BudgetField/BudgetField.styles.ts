import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, typography } = theme;
  return StyleSheet.create({
    group: { gap: spacing.sm },
    labelRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: sizes.touchTarget,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.md,
      borderWidth: sizes.borderWidth,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
    },
    input: {
      ...typography.body,
      flex: 1,
      minHeight: sizes.touchTarget,
      color: colors.textPrimary,
    },
  });
}
