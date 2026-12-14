import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.md },
    row: { gap: spacing.md },
    intro: { gap: spacing.md, marginBottom: spacing.md },
    banner: {
      height: sizes.bannerHeight,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.primary,
    },
    bannerImage: { ...StyleSheet.absoluteFill },
    skeletonGrid: { padding: spacing.lg, gap: spacing.md },
    skeletonCell: { height: sizes.touchTarget * 3 },
  });
}
