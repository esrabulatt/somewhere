import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl },
    sectionTitle: { marginTop: spacing.md },
  });
}
