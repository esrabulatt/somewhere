import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes } = theme;
  return StyleSheet.create({
    row: { flexDirection: 'row', justifyContent: 'space-between' },
    day: { flex: 1, alignItems: 'center', gap: spacing.xs },
    credit: { minHeight: sizes.touchTarget, justifyContent: 'center' },
  });
}
