import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    actions: { gap: spacing.sm, alignItems: 'flex-start' },
  });
}
