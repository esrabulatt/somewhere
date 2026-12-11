import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, radius, sizes } = theme;
  return StyleSheet.create({
    base: {
      width: sizes.touchTarget,
      height: sizes.touchTarget,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    plain: { backgroundColor: colors.transparent },
    filled: { backgroundColor: colors.surface, ...theme.shadows.sm },
    pressed: { backgroundColor: colors.surfaceMuted },
  });
}
