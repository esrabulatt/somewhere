import { Text as RNText } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER, useThemedStyles } from '@/theme';

import { makeStyles } from './Text.styles';

import type { TextColor } from './Text.styles';
import type { TypographyVariant } from '@/theme';
import type { TextProps as RNTextProps } from 'react-native';

export type TextProps = RNTextProps & {
  variant?: TypographyVariant;
  color?: TextColor;
  isCentered?: boolean;
};

const HEADING_VARIANTS: ReadonlySet<TypographyVariant> = new Set([
  'hero',
  'display',
  'h1',
  'h2',
  'h3',
]);

export function Text({
  variant = 'body',
  color = 'primary',
  isCentered = false,
  style,
  maxFontSizeMultiplier = MAX_FONT_SIZE_MULTIPLIER,
  accessibilityRole,
  ...rest
}: TextProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <RNText
      {...rest}
      accessibilityRole={accessibilityRole ?? (HEADING_VARIANTS.has(variant) ? 'header' : 'text')}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[styles[variant], styles[color], isCentered && styles.center, style]}
    />
  );
}
