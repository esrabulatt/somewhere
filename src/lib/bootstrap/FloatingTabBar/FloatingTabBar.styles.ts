import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

/** On a tablet the pill stays a pill instead of running across the screen. */
const MAX_WIDTH = 520;

export function makeStyles(theme: Theme) {
  const { colors, radius, shadows, sizes, spacing } = theme;
  return StyleSheet.create({
    root: {
      backgroundColor: colors.background,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xs,
    },
    /** Content fades out just above the pill, so the pill reads as floating over it. */
    fade: { position: 'absolute', left: 0, right: 0, top: -spacing.xl, height: spacing.xl },
    pill: {
      flexDirection: 'row',
      width: '100%',
      maxWidth: MAX_WIDTH,
      alignSelf: 'center',
      padding: spacing.xs,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      ...shadows.lg,
    },
    item: { minWidth: sizes.touchTarget, flexBasis: 0 },
    button: {
      height: sizes.chipHeight,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.xs,
      borderRadius: radius.pill,
      overflow: 'hidden',
    },
    highlight: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.pill,
      backgroundColor: colors.primary,
    },
    label: { flexShrink: 1, color: colors.onPrimary },
  });
}
