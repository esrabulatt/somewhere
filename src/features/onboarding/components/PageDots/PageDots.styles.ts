import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius } = theme;
  return StyleSheet.create({
    root: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
    dot: {
      width: spacing.sm,
      height: spacing.sm,
      borderRadius: radius.pill,
      backgroundColor: colors.borderStrong,
    },
    active: { width: spacing.xl, backgroundColor: colors.primary },
  });
}
