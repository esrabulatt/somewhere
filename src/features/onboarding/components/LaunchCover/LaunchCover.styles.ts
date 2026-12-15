import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing } = theme;
  return StyleSheet.create({
    root: { ...StyleSheet.absoluteFill, overflow: 'hidden', backgroundColor: colors.primary },
    content: { flex: 1, paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
    title: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.md },
    cue: { alignItems: 'center', gap: spacing.xxs, marginBottom: spacing.lg },
  });
}
