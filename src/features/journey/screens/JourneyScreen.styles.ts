import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const JOURNEY_SKELETON_HEIGHT = 120;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    content: { padding: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xxxl },
    days: { gap: spacing.md },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
