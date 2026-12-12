import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    root: { gap: spacing.lg },
    tabs: { gap: spacing.sm },
  });
}
