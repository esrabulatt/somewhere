import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes } = theme;
  return StyleSheet.create({
    grid: { gap: spacing.sm },
    row: { flexDirection: 'row', gap: spacing.sm },
    skeleton: { flex: 1, height: sizes.vibeCardHeight },
  });
}
