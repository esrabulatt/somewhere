import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.md },
    row: { gap: spacing.md },
    intro: { gap: spacing.sm, marginBottom: spacing.md },
    skeletonGrid: { padding: spacing.lg, gap: spacing.md },
    skeletonCell: { height: sizes.touchTarget * 3 },
  });
}
