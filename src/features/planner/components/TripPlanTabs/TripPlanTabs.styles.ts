import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  return StyleSheet.create({
    tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  });
}
