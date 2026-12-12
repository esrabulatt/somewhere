import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    facts: { flexDirection: 'row', gap: spacing.md },
    fact: { flex: 1 },
  });
}
