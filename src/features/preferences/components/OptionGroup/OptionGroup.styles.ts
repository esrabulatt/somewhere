import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    root: { gap: spacing.sm },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
