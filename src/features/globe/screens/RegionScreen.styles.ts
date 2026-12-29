import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const REGION_SKELETON_HEIGHT = 220;

export function makeStyles(theme: Theme) {
  const { spacing, sizes } = theme;
  return StyleSheet.create({
    list: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxxl },
    intro: { gap: spacing.xs },
    filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm },
    image: { height: sizes.bannerHeight },
    save: { position: 'absolute', top: spacing.sm, right: spacing.sm },
    body: { padding: spacing.lg, gap: spacing.xs },
  });
}
