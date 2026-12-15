import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const RESULT_SKELETON_HEIGHT = 280;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    /** The carousel runs edge to edge, so only the intro is padded. */
    page: { paddingVertical: spacing.lg, gap: spacing.md },
    intro: { gap: spacing.xs, alignItems: 'flex-start', paddingHorizontal: spacing.lg },
  });
}
