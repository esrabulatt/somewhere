import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, typography } = theme;
  return StyleSheet.create({
    root: { gap: spacing.lg },
    group: { gap: spacing.sm },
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
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
