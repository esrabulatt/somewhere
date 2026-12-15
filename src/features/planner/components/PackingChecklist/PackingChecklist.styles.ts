import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { spacing, sizes, motion } = theme;
  return StyleSheet.create({
    root: { gap: spacing.sm },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: spacing.md,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: sizes.touchTarget,
    },
    pressed: { opacity: motion.pressedOpacity },
    label: { flex: 1 },
  });
}
