import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes } = theme;
  return StyleSheet.create({
    root: { overflow: 'hidden', backgroundColor: colors.background },
    photo: { ...StyleSheet.absoluteFill },
    overlay: { flex: 1, paddingHorizontal: spacing.xl },
    topBar: { flexDirection: 'row', justifyContent: 'space-between' },
    skip: {
      minHeight: sizes.touchTarget,
      minWidth: sizes.touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.md },
    cue: {
      alignSelf: 'center',
      alignItems: 'center',
      minHeight: sizes.touchTarget,
      minWidth: sizes.touchTarget,
      paddingVertical: spacing.sm,
      gap: spacing.xs,
      marginBottom: spacing.lg,
    },
  });
}
