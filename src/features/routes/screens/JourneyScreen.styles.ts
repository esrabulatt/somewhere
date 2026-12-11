import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const JOURNEY_SKELETON_HEIGHT = 96;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    content: { padding: spacing.lg, gap: spacing.xl, paddingBottom: spacing.xxxl },
    intro: { gap: spacing.sm },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
