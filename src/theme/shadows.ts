import type { ColorPalette } from './colors';
import type { ViewStyle } from 'react-native';

type ShadowStyle = Pick<
  ViewStyle,
  'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius' | 'elevation'
>;

export type Shadows = { none: ShadowStyle; sm: ShadowStyle; md: ShadowStyle; lg: ShadowStyle };

/** Soft shadows; their colour depends on the palette, so they are built per theme. */
export function makeShadows(colors: ColorPalette): Shadows {
  return {
    none: { shadowColor: colors.shadow, shadowOpacity: 0, shadowRadius: 0, elevation: 0 },
    sm: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 1,
    },
    md: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 3,
    },
    lg: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.14,
      shadowRadius: 24,
      elevation: 6,
    },
  };
}
