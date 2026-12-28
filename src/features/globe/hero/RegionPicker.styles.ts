import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

const PLANET_SIZE = 60;
/** The orbit around the chosen planet; every planet keeps the room for it. */
const ORBIT_SIZE = 74;
const MOON_SIZE = 10;
const BUTTON_MIN_WIDTH = 80;
/** A planet without cities yet lies in the dark. */
const SOON_OPACITY = 0.4;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes, motion } = theme;
  return StyleSheet.create({
    regions: { gap: spacing.md },
    /** The row runs to the screen's edges, past the page's margins. */
    row: { marginHorizontal: -spacing.lg },
    rowContent: { gap: spacing.xs, paddingHorizontal: spacing.md },
    pressed: { opacity: motion.pressedOpacity },

    planetButton: { minWidth: BUTTON_MIN_WIDTH, alignItems: 'center', gap: spacing.xs },
    planetFrame: {
      width: ORBIT_SIZE,
      height: ORBIT_SIZE,
      alignItems: 'center',
      justifyContent: 'center',
    },
    planet: { width: PLANET_SIZE, height: PLANET_SIZE },
    planetSoon: { opacity: SOON_OPACITY },
    planetText: { alignItems: 'center', paddingHorizontal: spacing.xs },
    orbit: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidthThick,
      borderColor: colors.accent,
    },
    /** Centred on the orbit's line, at its top; the orbit turns it into place. */
    moon: {
      position: 'absolute',
      top: -(MOON_SIZE + sizes.borderWidthThick) / 2,
      width: MOON_SIZE,
      height: MOON_SIZE,
      borderRadius: radius.pill,
      backgroundColor: colors.textPrimary,
    },

    /** The subregions share one track, like stops on the same line. */
    subregions: {
      flexDirection: 'row',
      alignSelf: 'flex-start',
      maxWidth: '100%',
      padding: spacing.xs,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    subregion: {
      flexShrink: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: sizes.touchTarget,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.pill,
    },
    subregionSelected: { backgroundColor: colors.accentMuted },
    subregionLabel: { flexShrink: 1 },
    subregionDot: {
      width: spacing.sm,
      height: spacing.sm,
      borderRadius: radius.pill,
      backgroundColor: colors.accent,
    },
  });
}
