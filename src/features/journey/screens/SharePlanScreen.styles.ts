import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    content: { alignItems: 'center', padding: spacing.lg, gap: spacing.lg },
  });
}
