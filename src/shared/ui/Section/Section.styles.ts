import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  return StyleSheet.create({
    root: { gap: theme.spacing.md },
  });
}
