import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, sizes, radius } = theme;
  return StyleSheet.create({
    root: {
      height: sizes.mapHeight,
      borderRadius: radius.xl,
      overflow: 'hidden',
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      backgroundColor: colors.surfaceMuted,
    },
    map: { flex: 1 },
  });
}
