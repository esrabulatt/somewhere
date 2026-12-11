import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const SAVED_ROW_HEIGHT = 72;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.md },
    title: { marginBottom: spacing.sm },
  });
}
