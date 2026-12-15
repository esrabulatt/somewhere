import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, sizes, radius } = theme;
  return StyleSheet.create({
    banner: {
      height: sizes.bannerHeight,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.primary,
    },
    image: { ...StyleSheet.absoluteFill },
  });
}
