import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    root: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xxxl,
      gap: spacing.md,
    },
    content: { maxWidth: sizes.emptyStateMaxWidth, alignItems: 'center', gap: spacing.sm },
    iconWrap: {
      width: sizes.iconXl + spacing.xl,
      height: sizes.iconXl + spacing.xl,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primaryMuted,
      marginBottom: spacing.sm,
    },
    iconWrapError: { backgroundColor: colors.errorMuted },
    action: { marginTop: spacing.md },
  });
}
