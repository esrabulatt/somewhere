import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buttonVariants = ['primary', 'secondary', 'ghost'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    base: {
      minHeight: sizes.buttonHeight,
      minWidth: sizes.touchTarget,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderRadius: radius.pill,
      borderWidth: sizes.borderWidth,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    },
    fullWidth: { alignSelf: 'stretch' },
    /** Tighter sides for a secondary action sharing a row with text. */
    compact: { minHeight: sizes.touchTarget, paddingHorizontal: spacing.md },
    primary: { backgroundColor: colors.primary, borderColor: colors.primary },
    primaryPressed: { backgroundColor: colors.primaryPressed, borderColor: colors.primaryPressed },
    secondary: { backgroundColor: colors.surface, borderColor: colors.borderStrong },
    secondaryPressed: { backgroundColor: colors.surfaceMuted, borderColor: colors.borderStrong },
    ghost: { backgroundColor: colors.transparent, borderColor: colors.transparent },
    ghostPressed: { backgroundColor: colors.surfaceMuted, borderColor: colors.surfaceMuted },
    disabled: { backgroundColor: colors.disabled, borderColor: colors.disabled },
    /** A text-only button stays text-only when unavailable: no grey pill. */
    ghostDisabled: { backgroundColor: colors.transparent, borderColor: colors.transparent },
  });
}
