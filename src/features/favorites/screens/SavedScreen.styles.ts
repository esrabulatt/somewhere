import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const SAVED_ROW_HEIGHT = 72;

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    header: { gap: spacing.lg, marginBottom: spacing.sm },
  });
}
