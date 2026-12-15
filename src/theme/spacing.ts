/** 4pt grid. */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export type SpacingToken = keyof typeof spacing;

/** Fixed component sizes that are not spacing (touch targets, icons, bars). */
export const sizes = {
  touchTarget: 44,
  iconSm: 16,
  iconMd: 20,
  iconLg: 24,
  iconXl: 48,
  borderWidth: 1,
  borderWidthThick: 2,
  progressBarHeight: 8,
  badge: 24,
  buttonHeight: 52,
  chipHeight: 44,
  headerHeight: 56,
  emptyStateMaxWidth: 320,
  mapHeight: 220,
  mapStrokeWidth: 4,
  coverHeight: 280,
  /** Taller cover when a title is set on the photo. */
  coverHeightCaptioned: 420,
  /** Photo banner at the top of a tab. */
  bannerHeight: 240,
  timelineDot: 12,
  timelineLine: 2,
  /** Longest comfortable line of reading text on wide screens. */
  readableWidth: 560,
  /** Short decorative rule between a section number and its title. */
  ruleWidth: 40,
  /** Photo card in the experience grid. */
  vibeCardHeight: 200,
  /** Outline of a selected photo card. */
  selectionRing: 3,
} as const;
