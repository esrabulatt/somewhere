import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes } = theme;
  return StyleSheet.create({
    cover: {
      minHeight: sizes.bannerHeight,
      justifyContent: 'flex-end',
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },
    coverText: { padding: spacing.lg, gap: spacing.md },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    member: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    memberText: { flex: 1, gap: spacing.xxs },
    initial: {
      width: sizes.buttonHeight,
      height: sizes.buttonHeight,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary,
    },
    card: { gap: spacing.lg },
  });
}
