import { StyleSheet } from 'react-native';

import { globeColors } from '@/theme';

import type { Theme } from '@/theme';

/** The globe's diameter as a share of the card's height… */
const GLOBE_HEIGHT_RATIO = 1.02;
/** …and at most this share of its width, so its lit edge always shows on a narrow phone. */
const GLOBE_WIDTH_RATIO = 1.12;
/** Where the globe's centre sits in the card: to the right and low, partly cut off. */
const CENTRE = { x: 0.68, y: 0.58 } as const;
const CUE_SIZE = 48;

/** The globe's size and place in a card of the given size. */
export function placeGlobe(width: number, height: number) {
  return {
    diameter: Math.round(Math.min(height * GLOBE_HEIGHT_RATIO, width * GLOBE_WIDTH_RATIO)),
    centre: { x: width * CENTRE.x, y: height * CENTRE.y },
  };
}

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, motion } = theme;
  return StyleSheet.create({
    root: { gap: spacing.md },
    card: {
      borderRadius: radius.xxl,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      overflow: 'hidden',
      backgroundColor: globeColors.space,
    },
    sky: StyleSheet.absoluteFill,
    cue: {
      position: 'absolute',
      bottom: spacing.md,
      alignSelf: 'center',
      width: CUE_SIZE,
      height: CUE_SIZE,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: globeColors.cue,
      ...theme.shadows.md,
    },
    pressed: { opacity: motion.pressedOpacity },
  });
}
