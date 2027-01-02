import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

/** The size a story is laid out for; the picture is saved three times as large. */
export const CARD_SIZE = { width: 300, height: 533 } as const;

/** Small, as on a printed card; the picture is large enough to read it. */
const CREDIT_TEXT = { fontSize: 8, lineHeight: 11 } as const;

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    card: {
      ...CARD_SIZE,
      overflow: 'hidden',
      padding: spacing.xl,
      justifyContent: 'space-between',
      backgroundColor: colors.surfaceInverse,
    },
    image: { ...StyleSheet.absoluteFill },
    top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    badge: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radius.pill,
      backgroundColor: colors.primary,
    },
    bottom: { gap: spacing.sm },
    stops: { gap: spacing.xs, marginTop: spacing.xs },
    stop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    dot: {
      width: sizes.timelineDot / 2,
      height: sizes.timelineDot / 2,
      borderRadius: radius.pill,
      backgroundColor: colors.primary,
    },
    stopName: { flexShrink: 1 },
    credit: {
      marginTop: spacing.sm,
      ...CREDIT_TEXT,
    },
  });
}
