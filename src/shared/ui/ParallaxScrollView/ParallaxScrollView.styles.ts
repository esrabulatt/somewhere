import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing } = theme;
  return StyleSheet.create({
    cover: { overflow: 'hidden', backgroundColor: colors.skeleton },
    image: { flex: 1 },
    content: {
      padding: spacing.lg,
      gap: spacing.xl,
      paddingBottom: spacing.xxxl,
      backgroundColor: colors.background,
    },
  });
}
