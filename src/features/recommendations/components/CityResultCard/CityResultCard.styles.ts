import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const COVER_ASPECT_RATIO = 16 / 9;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius } = theme;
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
    cost: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
    reason: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
    reasonText: { flex: 1 },
  });
}
