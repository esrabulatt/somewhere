import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    content: {
      flexGrow: 1,
      padding: spacing.lg,
      gap: spacing.lg,
      width: '100%',
      maxWidth: sizes.readableWidth,
      alignSelf: 'center',
    },
    reveal: { gap: spacing.md },
    photo: {
      height: sizes.coverHeightCaptioned,
      borderRadius: radius.xxl,
      overflow: 'hidden',
      backgroundColor: colors.skeleton,
    },
    image: { ...StyleSheet.absoluteFill },
    actions: { gap: spacing.sm },
  });
}
