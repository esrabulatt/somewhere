import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const DISH_CARD = { width: 208, pictureHeight: 156 } as const;

export function makeStyles(theme: Theme) {
  const { colors, spacing, sizes, radius } = theme;
  return StyleSheet.create({
    group: { gap: spacing.md },
    /** The row runs to the screen's edges, past the page's margins. */
    row: { marginHorizontal: -spacing.lg },
    rowContent: { gap: spacing.md, paddingHorizontal: spacing.lg },
    card: {
      width: DISH_CARD.width,
      borderRadius: radius.xl,
      borderWidth: sizes.borderWidth,
      borderColor: colors.border,
      overflow: 'hidden',
      backgroundColor: colors.surface,
    },
    /** Nothing is written on the photo, so it keeps its full colour. */
    picture: { height: DISH_CARD.pictureHeight },
    photo: StyleSheet.absoluteFill,
    backdrop: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
    text: { gap: spacing.xs, padding: spacing.md },
  });
}
