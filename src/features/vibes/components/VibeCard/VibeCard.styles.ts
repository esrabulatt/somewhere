import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

const PHOTO_ASPECT_RATIO = 4 / 3;

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius, motion } = theme;
  return StyleSheet.create({
    card: {
      flex: 1,
      // A column never grows past its share of the row, whatever the text inside.
      minWidth: 0,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },
    pressable: { flex: 1 },
    pressed: { opacity: motion.pressedOpacity },
    photo: {
      aspectRatio: PHOTO_ASPECT_RATIO,
      borderRadius: radius.xl,
      overflow: 'hidden',
      backgroundColor: colors.surfaceMuted,
    },
    image: StyleSheet.absoluteFill,
    badge: {
      position: 'absolute',
      top: spacing.sm,
      right: spacing.sm,
      height: sizes.badge + spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.pill,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      backgroundColor: colors.accent,
    },
    text: { padding: spacing.md, paddingBottom: spacing.lg, gap: spacing.xxs },
    ring: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.xl,
      borderWidth: sizes.selectionRing,
      pointerEvents: 'none',
    },
  });
}
