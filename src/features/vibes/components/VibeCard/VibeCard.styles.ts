import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, shadows, motion } = theme;
  return StyleSheet.create({
    card: {
      flex: 1,
      borderRadius: radius.xl,
      borderWidth: sizes.borderWidthThick,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      ...shadows.sm,
    },
    content: {
      flexGrow: 1,
      minHeight: sizes.touchTarget * 3,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    pressed: { opacity: motion.pressedOpacity },
    topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    badge: {
      minWidth: sizes.badge,
      height: sizes.badge,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
    },
  });
}
