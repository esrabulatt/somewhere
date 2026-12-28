import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

const TILE_MIN_HEIGHT = 168;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius } = theme;
  return StyleSheet.create({
    facts: { gap: spacing.lg },
    /** A single season leaves room for the stay beside it. */
    factsInRow: { flexDirection: 'row', gap: spacing.sm },
    fact: { gap: spacing.sm },
    factInRow: { flex: 1 },
    tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    tile: {
      flexGrow: 1,
      /** Three to a row at most. */
      flexBasis: '28%',
      minHeight: TILE_MIN_HEIGHT,
      justifyContent: 'flex-end',
      gap: spacing.xxs,
      padding: spacing.md,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surfaceMuted,
    },
    tileHalf: { flexBasis: '40%' },
    photo: StyleSheet.absoluteFill,
  });
}
