import { StyleSheet } from 'react-native';

import { globeColors } from '@/theme';

import type { Theme } from '@/theme';

const TILE_MIN_HEIGHT = 148;
const BADGE_SIZE = 28;
const TRACK_HEIGHT = 4;
const BEST_SCORE = { fontSize: 56, lineHeight: 62 } as const;
/** The vibe's colour laid thinly over its photo, so the tiles read as one set. */
const WASH_OPACITY = 0.12;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius } = theme;
  return StyleSheet.create({
    mosaic: { gap: spacing.sm },
    /** The best vibe takes two thirds of the first row, two others stack beside it. */
    row: { flexDirection: 'row', gap: spacing.sm },
    side: { flex: 1, gap: spacing.sm },
    tile: {
      flex: 1,
      minHeight: TILE_MIN_HEIGHT,
      justifyContent: 'space-between',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surfaceMuted,
    },
    tileBest: {
      flex: 2,
      minHeight: TILE_MIN_HEIGHT * 2 + spacing.sm,
      padding: spacing.lg,
      borderRadius: radius.xxl,
    },
    photo: StyleSheet.absoluteFill,
    wash: { ...StyleSheet.absoluteFill, opacity: WASH_OPACITY },
    top: { flexDirection: 'row', justifyContent: 'space-between' },
    icon: {
      minWidth: BADGE_SIZE,
      minHeight: BADGE_SIZE,
      padding: spacing.xs,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pick: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: spacing.xxs,
      minWidth: BADGE_SIZE,
      minHeight: BADGE_SIZE,
      justifyContent: 'center',
      paddingHorizontal: spacing.xs + spacing.xxs,
      borderRadius: radius.pill,
      backgroundColor: globeColors.cue,
    },
    pickText: { color: globeColors.onCue },
    text: { gap: spacing.xxs },
    scoreBest: BEST_SCORE,
    track: {
      height: TRACK_HEIGHT,
      marginTop: spacing.xs,
      borderRadius: radius.pill,
      overflow: 'hidden',
      backgroundColor: globeColors.glassBorder,
    },
    fill: { height: '100%', borderRadius: radius.pill },
  });
}
