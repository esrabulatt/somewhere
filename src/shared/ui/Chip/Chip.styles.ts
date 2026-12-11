import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes } = theme;
  return StyleSheet.create({
    base: {
      minHeight: sizes.chipHeight,
      minWidth: sizes.touchTarget,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surface,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
    },
    selected: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
    selectedPressed: { backgroundColor: colors.primaryPressed },
    disabled: { backgroundColor: colors.disabled, borderColor: colors.disabled },
  });
}
