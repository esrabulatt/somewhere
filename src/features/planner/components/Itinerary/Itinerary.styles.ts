import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes, colors } = theme;
  return StyleSheet.create({
    root: { gap: spacing.md },
    routes: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    day: { gap: spacing.md },
    part: {
      gap: spacing.xs,
      paddingTop: spacing.sm,
      borderTopWidth: sizes.borderWidth,
      borderTopColor: colors.border,
    },
    stop: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    /** At least this wide, so the names line up; wider when the text is scaled up. */
    time: { minWidth: sizes.touchTarget + spacing.sm, flexShrink: 0, paddingTop: spacing.xxs },
    /** In line with the stops' names. */
    leg: { paddingLeft: sizes.touchTarget + spacing.sm + spacing.md, paddingVertical: spacing.xs },
    stopBody: { flex: 1, gap: spacing.xxs, paddingTop: spacing.xxs },
    removed: { gap: spacing.sm },
    add: { alignItems: 'flex-start', gap: spacing.sm },
    controls: { flexDirection: 'row', gap: spacing.xs, marginLeft: -spacing.sm },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  });
}
