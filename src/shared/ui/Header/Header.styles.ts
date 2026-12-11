import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes } = theme;
  return StyleSheet.create({
    root: {
      minHeight: sizes.headerHeight,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
      gap: spacing.sm,
    },
    side: { minWidth: sizes.touchTarget, alignItems: 'center', justifyContent: 'center' },
    titleWrap: { flex: 1 },
  });
}
