import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    root: { gap: spacing.md },
    summary: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    summaryText: { flex: 1, gap: spacing.xxs },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    monthBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    week: { flexDirection: 'row' },
    cell: {
      flex: 1,
      height: sizes.touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radius.pill,
    },
    selected: { backgroundColor: colors.primary },
  });
}
