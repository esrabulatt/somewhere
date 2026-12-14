import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    root: {
      ...StyleSheet.absoluteFill,
      justifyContent: 'flex-end',
      padding: spacing.xl,
      gap: spacing.sm,
    },
  });
}
