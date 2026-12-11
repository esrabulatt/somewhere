import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const DETAIL_SKELETON_HEIGHT = 120;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    content: { padding: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xxxl },
  });
}
