import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, typography } = theme;
  return StyleSheet.create({
    field: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: sizes.buttonHeight,
      marginHorizontal: spacing.lg,
      paddingLeft: spacing.lg,
      borderRadius: radius.md,
      borderWidth: sizes.borderWidth,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
    },
    input: {
      ...typography.body,
      flex: 1,
      minWidth: 0,
      minHeight: sizes.buttonHeight,
      paddingHorizontal: spacing.md,
      color: colors.textPrimary,
    },
    list: { flexGrow: 1, padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl },
  });
}
