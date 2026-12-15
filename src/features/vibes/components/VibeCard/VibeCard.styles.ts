import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, shadows, motion } = theme;
  const chip = sizes.badge + spacing.sm;
  return StyleSheet.create({
    card: {
      flex: 1,
      // A column never grows past its share of the row, whatever the text inside.
      minWidth: 0,
      height: sizes.vibeCardHeight,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surfaceMuted,
      ...shadows.sm,
    },
    pressable: { flex: 1 },
    pressed: { opacity: motion.pressedOpacity },
    image: { ...StyleSheet.absoluteFill },
    content: { flex: 1, padding: spacing.md, justifyContent: 'space-between' },
    topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    iconChip: {
      width: chip,
      height: chip,
      borderRadius: radius.pill,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.scrimSoft,
    },
    badge: {
      height: chip,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.pill,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      backgroundColor: colors.accent,
    },
    text: { gap: spacing.xxs },
    ring: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.xl,
      borderWidth: sizes.selectionRing,
      pointerEvents: 'none',
    },
  });
}
