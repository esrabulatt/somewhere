import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes } = theme;
  return StyleSheet.create({
    cover: { height: sizes.coverHeight, overflow: 'hidden', backgroundColor: colors.skeleton },
    image: { flex: 1 },
    content: {
      padding: spacing.lg,
      gap: spacing.xl,
      paddingBottom: spacing.xxxl,
      backgroundColor: colors.background,
    },
  });
}
