import { darkColors, lightColors } from './colors';
import { motion } from './motion';
import { radius } from './radius';
import { makeShadows } from './shadows';
import { sizes, spacing } from './spacing';
import { typography } from './typography';

import type { ColorPalette } from './colors';
import type { Shadows } from './shadows';

export const colorSchemes = ['light', 'dark'] as const;
export type ColorScheme = (typeof colorSchemes)[number];

export const themePreferences = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof themePreferences)[number];

export type Theme = {
  scheme: ColorScheme;
  colors: ColorPalette;
  spacing: typeof spacing;
  sizes: typeof sizes;
  radius: typeof radius;
  typography: typeof typography;
  shadows: Shadows;
  motion: typeof motion;
};

function buildTheme(scheme: ColorScheme): Theme {
  const colors = scheme === 'dark' ? darkColors : lightColors;
  return {
    scheme,
    colors,
    spacing,
    sizes,
    radius,
    typography,
    shadows: makeShadows(colors),
    motion,
  };
}

export const lightTheme: Theme = buildTheme('light');
export const darkTheme: Theme = buildTheme('dark');

/** Resolves the user's preference against the OS scheme (null when the OS reports none). */
export function resolveColorScheme(
  preference: ThemePreference,
  systemScheme: ColorScheme | null | undefined,
): ColorScheme {
  if (preference === 'system') {
    return systemScheme === 'dark' ? 'dark' : 'light';
  }
  return preference;
}

export function getTheme(scheme: ColorScheme): Theme {
  return scheme === 'dark' ? darkTheme : lightTheme;
}
