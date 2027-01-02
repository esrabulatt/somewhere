import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, sizes, motion } = theme;
  return StyleSheet.create({
    root: { flexDirection: 'row' },
    option: {
      minWidth: sizes.touchTarget,
      minHeight: sizes.touchTarget,
      alignItems: 'center',
      justifyContent: 'center',
    },
    selected: { borderBottomWidth: 2, borderColor: colors.primary },
    pressed: { opacity: motion.pressedOpacity },
  });
}
