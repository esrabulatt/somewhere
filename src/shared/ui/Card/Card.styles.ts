import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, shadows, motion, sizes } = theme;
  return StyleSheet.create({
    base: {
      backgroundColor: colors.surface,
      borderRadius: radius.xl,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      overflow: 'hidden',
      ...shadows.md,
    },
    padded: { padding: spacing.lg },
    muted: { backgroundColor: colors.surfaceMuted, ...shadows.none },
    pressed: { opacity: motion.pressedOpacity, transform: [{ scale: motion.pressedScale }] },
  });
}
