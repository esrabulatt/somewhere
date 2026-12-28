import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, typography } = theme;
  return StyleSheet.create({
    root: { gap: spacing.sm },
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: sizes.buttonHeight,
      borderRadius: radius.md,
      borderWidth: sizes.borderWidth,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
    },
    boxFocused: { borderColor: colors.primary },
    boxInvalid: { borderColor: colors.error },
    input: {
      ...typography.body,
      flex: 1,
      minWidth: 0,
      minHeight: sizes.buttonHeight,
      paddingHorizontal: spacing.lg,
      color: colors.textPrimary,
    },
  });
}
