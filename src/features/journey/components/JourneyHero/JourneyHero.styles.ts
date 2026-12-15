import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, sizes, radius, spacing, motion } = theme;
  return StyleSheet.create({
    root: { gap: spacing.sm },
    banner: {
      height: sizes.bannerHeight,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.skeleton,
    },
    pressed: { opacity: motion.pressedOpacity },
    image: { ...StyleSheet.absoluteFill },
  });
}
