import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  return StyleSheet.create({
    intro: { gap: theme.spacing.sm },
  });
}
