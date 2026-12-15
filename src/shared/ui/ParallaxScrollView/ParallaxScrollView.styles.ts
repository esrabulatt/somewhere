import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing } = theme;
  return StyleSheet.create({
    root: { flex: 1 },
    cover: { overflow: 'hidden', backgroundColor: colors.skeleton },
    caption: { ...StyleSheet.absoluteFill },
    image: { flex: 1 },
    content: {
      padding: spacing.lg,
      gap: spacing.xl,
      paddingBottom: spacing.xxxl,
      backgroundColor: colors.background,
    },
  });
}
