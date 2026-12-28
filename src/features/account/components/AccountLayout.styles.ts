import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export function makeStyles(theme: Theme) {
  const { colors, spacing, radius, sizes } = theme;
  return StyleSheet.create({
    scroll: { flexGrow: 1, paddingBottom: spacing.xxxl },
    cover: {
      height: sizes.coverHeight,
      overflow: 'hidden',
      borderBottomLeftRadius: radius.xxl,
      borderBottomRightRadius: radius.xxl,
      backgroundColor: colors.surface,
    },
    back: { position: 'absolute', left: spacing.sm },
    form: {
      width: '100%',
      maxWidth: sizes.readableWidth,
      alignSelf: 'center',
      padding: spacing.lg,
      paddingTop: spacing.xl,
      gap: spacing.lg,
    },
  });
}
