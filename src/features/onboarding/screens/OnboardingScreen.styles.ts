import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    list: { flex: 1 },
    footer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, gap: spacing.lg },
    actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  });
}
