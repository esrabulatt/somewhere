import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

/** A taller photo than a list row: the card is a showcase in the results carousel. */
export const COVER_ASPECT_RATIO = 4 / 3;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes } = theme;
  return StyleSheet.create({
    cover: { width: '100%', aspectRatio: COVER_ASPECT_RATIO, backgroundColor: colors.skeleton },
    body: { padding: spacing.lg, gap: spacing.sm },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    title: { flex: 1 },
    score: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radius.pill,
      backgroundColor: colors.primaryMuted,
    },
    matches: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
    match: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: colors.primary,
    },
    save: { position: 'absolute', top: spacing.sm, right: spacing.sm },
    cost: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
    reason: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
    reasonText: { flex: 1 },
  });
}
