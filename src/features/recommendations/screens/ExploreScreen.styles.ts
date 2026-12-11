import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const RESULT_SKELETON_HEIGHT = 280;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.lg },
    intro: { gap: spacing.xs, alignItems: 'flex-start' },
  });
}
