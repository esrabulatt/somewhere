import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

/** On a wide screen the page stays a column in the middle. */
const MAX_WIDTH = 960;
/** The globe card's share of the screen height, so the regions still fit under it. */
const CARD_HEIGHT_RATIO = 0.46;
const CARD_HEIGHT = { min: 300, max: 560 } as const;

export function globeCardSize(theme: Theme, screen: { width: number; height: number }) {
  const { min, max } = CARD_HEIGHT;
  return {
    width: Math.min(screen.width, MAX_WIDTH) - theme.spacing.lg * 2,
    height: Math.round(Math.min(Math.max(screen.height * CARD_HEIGHT_RATIO, min), max)),
  };
}

export function makeStyles(theme: Theme) {
  const { spacing, sizes, motion } = theme;
  return StyleSheet.create({
    page: {
      width: '100%',
      maxWidth: MAX_WIDTH,
      alignSelf: 'center',
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
    },
    topBar: {
      minHeight: sizes.headerHeight,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    brand: { flexShrink: 1 },
    topBarActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    menu: {
      width: sizes.touchTarget,
      height: sizes.touchTarget,
      alignItems: 'flex-end',
      justifyContent: 'center',
      gap: spacing.xs + spacing.xxs,
    },
    menuPressed: { opacity: motion.pressedOpacity },
    menuLine: { width: 22, height: 2, backgroundColor: theme.colors.textPrimary },
    menuLineShort: { width: 15, marginRight: 7 },
    intro: { gap: spacing.xs, paddingTop: spacing.sm, paddingBottom: spacing.lg },
    experiences: { paddingTop: spacing.xl, gap: spacing.md },
    heading: { gap: spacing.xs },
  });
}
