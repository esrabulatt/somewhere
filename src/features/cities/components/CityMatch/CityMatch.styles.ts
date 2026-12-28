import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing } = theme;
  return StyleSheet.create({
    line: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
    lineText: { flex: 1 },
    /** Outlined in the caveats' own colour, so they stand apart from the reasons. */
    caveats: { gap: spacing.md, borderColor: colors.warning },
  });
}
