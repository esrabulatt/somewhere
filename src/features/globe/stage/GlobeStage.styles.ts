import { StyleSheet } from 'react-native';

import { globeColors } from '@/theme';

import type { Theme } from '@/theme';

export const PIN_TOUCH_SIZE = 44;
/** How strongly the callout card frosts the globe behind it (1–100). */
export const CARD_BLUR = 28;
const PIN_DOT = 12;
const PIN_SELECTED = 18;

export function makeStyles(theme: Theme) {
  const { radius, spacing, sizes } = theme;
  return StyleSheet.create({
    stage: { alignSelf: 'stretch' },
    /** Up close the globe is larger than the stage: its edges are cut, the callout is not. */
    clip: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
    sphere: { position: 'absolute' },
    tapArea: { position: 'absolute', borderRadius: radius.pill },
    pin: { position: 'absolute', left: 0, top: 0, width: PIN_TOUCH_SIZE, height: PIN_TOUCH_SIZE },
    pinTouch: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    pinHalo: {
      position: 'absolute',
      width: PIN_DOT,
      height: PIN_DOT,
      borderRadius: radius.pill,
      backgroundColor: globeColors.pinHalo,
    },
    pinDot: {
      width: PIN_DOT,
      height: PIN_DOT,
      borderRadius: radius.pill,
      backgroundColor: globeColors.pin,
      borderWidth: sizes.borderWidth * 2,
      borderColor: globeColors.callout,
    },
    pinSoon: { backgroundColor: globeColors.space, borderColor: globeColors.callout },
    pinSelected: { width: PIN_SELECTED, height: PIN_SELECTED },
    calloutLine: { position: 'absolute', left: 0, top: 0 },
    card: {
      position: 'absolute',
      gap: spacing.xs,
      padding: spacing.md,
      borderRadius: radius.lg,
      borderWidth: sizes.borderWidth,
      borderColor: globeColors.glassBorder,
      ...theme.shadows.md,
    },
    /** The frosted glass behind the card's content, clipped to its rounded corners. */
    cardGlass: { ...StyleSheet.absoluteFill, borderRadius: radius.lg, overflow: 'hidden' },
    cardFill: StyleSheet.absoluteFill,
    /** Rounded itself too: browsers do not clip a blur to its parent's corners. */
    cardBlur: { ...StyleSheet.absoluteFill, borderRadius: radius.lg, overflow: 'hidden' },
    cardTint: { backgroundColor: globeColors.glass },
    cardSheen: { position: 'absolute', left: 0, right: 0, top: 0, height: '55%' },
    cardTitle: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
    cardFacts: { flex: 1, textAlign: 'right' },
  });
}

type StageSize = { height: number; diameter: number; glow: number; x: number; y: number };

/** Sizes that depend on the screen: the stage height and where the globe's centre sits in it. */
export function makeStageLayout({ height, diameter, glow, x, y }: StageSize) {
  const left = x - diameter / 2;
  const top = y - diameter / 2;
  return StyleSheet.create({
    stage: { height },
    sphere: { left: left - glow, top: top - glow },
    tapArea: { left, top, width: diameter, height: diameter },
  });
}

/** The callout card sits over the end of its line, within the stage, and grows upwards. */
export function makeCardPlacement(
  stage: { width: number; height: number },
  lineEnd: { x: number; y: number },
  width: number,
  margin: number,
) {
  const left = Math.min(Math.max(lineEnd.x - width / 2, margin), stage.width - width - margin);
  return StyleSheet.create({
    card: { left, bottom: stage.height - lineEnd.y, width },
  });
}

/** The canvas the globe is drawn on: the globe and its glow all round. */
export function makeSphereCanvas(box: number) {
  return StyleSheet.create({ canvas: { width: box, height: box } });
}
