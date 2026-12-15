import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

/** Share of the screen width a card takes; the rest shows the neighbours peeking in. */
const CARD_WIDTH_RATIO = 0.8;
/** Widest card on tablets, so it does not become a banner. */
const MAX_CARD_WIDTH = 420;

export type CarouselLayout = { cardWidth: number; interval: number };

/** Card width and snap interval (card + gap) for a screen this wide. */
export function carouselLayout(theme: Theme, screenWidth: number): CarouselLayout {
  const cardWidth = Math.round(Math.min(screenWidth * CARD_WIDTH_RATIO, MAX_CARD_WIDTH));
  return { cardWidth, interval: cardWidth + theme.spacing.md };
}

/** Index of the card centred at horizontal offset `x`, kept within the list. */
export function activeIndexAt(x: number, interval: number, count: number): number {
  'worklet';
  return Math.min(Math.max(Math.round(x / interval), 0), Math.max(count - 1, 0));
}

export function makeCarouselStyles(theme: Theme, screenWidth: number, layout: CarouselLayout) {
  const { spacing } = theme;
  return StyleSheet.create({
    /** Side padding centres the first and last card. */
    list: {
      paddingHorizontal: (screenWidth - layout.cardWidth) / 2,
      paddingVertical: spacing.sm,
      gap: spacing.md,
      alignItems: 'flex-start',
    },
    item: { width: layout.cardWidth },
    position: { alignSelf: 'center' },
  });
}
