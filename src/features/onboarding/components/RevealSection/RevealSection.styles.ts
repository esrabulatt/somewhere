import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes } = theme;
  return StyleSheet.create({
    root: {
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xxxl * 2,
      alignItems: 'center',
      backgroundColor: colors.background,
    },
    content: {
      width: '100%',
      maxWidth: sizes.readableWidth,
      alignItems: 'center',
      gap: spacing.lg,
    },
    marker: { alignItems: 'center', gap: spacing.md },
    rule: {
      width: sizes.ruleWidth,
      height: sizes.borderWidth,
      backgroundColor: colors.borderStrong,
    },
  });
}
