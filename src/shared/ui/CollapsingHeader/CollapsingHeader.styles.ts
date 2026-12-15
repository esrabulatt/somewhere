import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, shadows } = theme;
  return StyleSheet.create({
    root: { position: 'absolute', top: 0, left: 0, right: 0 },
    background: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.background,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    row: {
      minHeight: sizes.headerHeight,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.sm,
      gap: spacing.sm,
    },
    /** Round light chip so the icons read on any photo. */
    chip: { borderRadius: radius.pill, backgroundColor: colors.surface, ...shadows.sm },
    spacer: { width: sizes.touchTarget },
    titleWrap: { flex: 1 },
  });
}
