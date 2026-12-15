import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, radius, typography } = theme;
  return StyleSheet.create({
    badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm + spacing.xxs,
      borderRadius: radius.pill,
    },
    /** Caption size in the label's semibold face, so two badges fit on a phone row. */
    label: { fontFamily: typography.label.fontFamily, fontWeight: typography.label.fontWeight },
  });
}
