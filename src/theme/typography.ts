import type { TextStyle } from 'react-native';

/**
 * Font families. Fraunces (a soft serif) carries the "travel magazine" feel in headings;
 * Inter keeps body text plain and readable, as the guide asks for simple typography.
 * The keys match the names registered with `useFonts` in the root layout.
 */
export const fontFamilies = {
  displaySemiBold: 'Fraunces_600SemiBold',
  displayBold: 'Fraunces_700Bold',
  bodyRegular: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
} as const;

export const typographyVariants = [
  'hero',
  'eyebrow',
  'display',
  'h1',
  'h2',
  'h3',
  'body',
  'bodySmall',
  'caption',
  'label',
] as const;

export type TypographyVariant = (typeof typographyVariants)[number];

type TypographyStyle = Required<
  Pick<TextStyle, 'fontFamily' | 'fontSize' | 'lineHeight' | 'fontWeight' | 'letterSpacing'>
>;

/**
 * Variants set in capitals. `<Text>` uppercases them with the current language's rules
 * (Turkish i → İ), which the `textTransform` style ignores on web and iOS.
 */
export const uppercaseVariants: ReadonlySet<TypographyVariant> = new Set(['hero', 'eyebrow']);

export const typography: Record<TypographyVariant, TypographyStyle> = {
  /** Editorial cover title: wide-spaced capitals over a photo. Write the text in normal case. */
  hero: {
    fontFamily: fontFamilies.displaySemiBold,
    fontSize: 34,
    lineHeight: 44,
    fontWeight: '600',
    letterSpacing: 4,
  },
  /** Small spaced line above a title, like a magazine kicker. */
  eyebrow: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 2.4,
  },
  display: {
    fontFamily: fontFamilies.displayBold,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  h1: {
    fontFamily: fontFamilies.displaySemiBold,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  h2: {
    fontFamily: fontFamilies.displaySemiBold,
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  h3: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    letterSpacing: 0,
  },
  body: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    letterSpacing: 0,
  },
  bodySmall: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    letterSpacing: 0,
  },
  caption: {
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
};

/** Upper bound for Dynamic Type so large text never breaks layouts. */
export const MAX_FONT_SIZE_MULTIPLIER = 1.6;
