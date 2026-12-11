import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const COVER_ASPECT_RATIO = 3 / 2;

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius } = theme;
  return StyleSheet.create({
    cover: {
      width: '100%',
      aspectRatio: COVER_ASPECT_RATIO,
      borderRadius: radius.xl,
      backgroundColor: colors.skeleton,
    },
    facts: { flexDirection: 'row', gap: spacing.md },
    fact: { flex: 1 },
  });
}
