import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const textColors = [
  'primary',
  'secondary',
  'muted',
  'inverse',
  'brand',
  'accent',
  'onPrimary',
  'onAccent',
  'error',
  'success',
  'onImage',
] as const;
export type TextColor = (typeof textColors)[number];

export function makeStyles(theme: Theme) {
  const { colors, typography } = theme;
  return StyleSheet.create({
    hero: typography.hero,
    eyebrow: typography.eyebrow,
    display: typography.display,
    h1: typography.h1,
    h2: typography.h2,
    h3: typography.h3,
    body: typography.body,
    bodySmall: typography.bodySmall,
    caption: typography.caption,
    label: typography.label,
    primary: { color: colors.textPrimary },
    secondary: { color: colors.textSecondary },
    muted: { color: colors.textMuted },
    inverse: { color: colors.textInverse },
    brand: { color: colors.primary },
    accent: { color: colors.accent },
    onPrimary: { color: colors.onPrimary },
    error: { color: colors.error },
    success: { color: colors.success },
    onImage: { color: colors.onImage },
    onAccent: { color: colors.onAccent },
    center: { textAlign: 'center' },
  });
}
