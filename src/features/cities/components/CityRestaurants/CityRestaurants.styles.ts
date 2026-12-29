import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

const EMBLEM_SIZE = 52;

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, motion } = theme;
  return StyleSheet.create({
    list: { gap: spacing.md },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      padding: spacing.md,
      borderRadius: radius.xl,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    pressed: { opacity: motion.pressedOpacity, transform: [{ scale: motion.pressedScale }] },
    emblem: {
      width: EMBLEM_SIZE,
      height: EMBLEM_SIZE,
      borderRadius: radius.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: { flex: 1, gap: spacing.xxs },
  });
}
