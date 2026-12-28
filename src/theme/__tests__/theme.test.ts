import {
  darkColors,
  getTheme,
  getVibeColor,
  lightColors,
  resolveColorScheme,
  onVibeGlow,
  vibeColors,
} from '@/theme';

import type { ColorPalette } from '@/theme';

/** WCAG 2.x relative luminance of a #RRGGBB colour. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  const [r = 0, g = 0, b = 0] = channels.map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** A `rgba(r, g, b, a)` colour laid over an opaque `#RRGGBB` one, as `#RRGGBB`. */
function composite(rgba: string, under: string): string {
  const [r = 0, g = 0, b = 0, alpha = 1] = (rgba.match(/[\d.]+/g) ?? []).map(Number);
  return `#${[r, g, b]
    .map((channel, index) => {
      const below = Number.parseInt(under.slice(1 + index * 2, 3 + index * 2), 16);
      const mixed = Math.round(channel * alpha + below * (1 - alpha));
      return mixed.toString(16).padStart(2, '0');
    })
    .join('')}`;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
}

const AA_NORMAL_TEXT = 4.5;
const AA_NON_TEXT = 3;
const TEXT_TOKENS = [
  'textPrimary',
  'textSecondary',
  'textMuted',
  'primary',
  'accent',
  'error',
  'success',
] as const;
const SURFACES = ['background', 'surface', 'surfaceMuted'] as const;

describe.each<[string, ColorPalette]>([
  ['light', lightColors],
  ['dark', darkColors],
])('%s palette', (_name, palette) => {
  it.each(TEXT_TOKENS)('%s meets WCAG AA on every surface', (token) => {
    for (const surface of SURFACES) {
      expect(contrast(palette[token], palette[surface])).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    }
  });

  it('keeps outlines and indicators visible on every surface (WCAG 1.4.11)', () => {
    for (const surface of SURFACES) {
      expect(contrast(palette.borderStrong, palette[surface])).toBeGreaterThanOrEqual(AA_NON_TEXT);
    }
  });

  it('keeps text on a scrimmed photo readable even when the photo is white', () => {
    const WHITE_PHOTO = '#FFFFFF';
    for (const scrim of [palette.scrimSoft, palette.scrimStrong]) {
      expect(contrast(palette.onImage, composite(scrim, WHITE_PHOTO))).toBeGreaterThanOrEqual(
        AA_NORMAL_TEXT,
      );
    }
  });

  it('keeps disabled labels readable', () => {
    expect(contrast(palette.onDisabled, palette.disabled)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });

  it('keeps onPrimary readable on primary and onAccent on accent', () => {
    expect(contrast(palette.onPrimary, palette.primary)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    expect(contrast(palette.onAccent, palette.accent)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
  });
});

describe('vibe colours', () => {
  it.each(Object.entries(vibeColors))(
    '%s keeps its label readable on the gradient',
    (_token, color) => {
      for (const stop of color.gradient) {
        expect(contrast(color.onGradient, stop)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
      }
    },
  );

  it.each(Object.entries(vibeColors))(
    '%s stands out on dark and light surfaces',
    (_token, color) => {
      for (const surface of [darkColors.background, darkColors.surface]) {
        expect(contrast(color.glow, surface)).toBeGreaterThanOrEqual(AA_NON_TEXT);
      }
      expect(contrast(onVibeGlow, color.glow)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
      for (const surface of [lightColors.background, lightColors.surface]) {
        expect(contrast(color.tint, surface)).toBeGreaterThanOrEqual(AA_NON_TEXT);
      }
    },
  );

  it('falls back to the default colour for unknown tokens', () => {
    expect(getVibeColor('sea')).toBe(vibeColors.sea);
    expect(getVibeColor('not-a-vibe')).toBe(vibeColors.default);
  });
});

describe('resolveColorScheme', () => {
  it('follows the system when the preference is "system"', () => {
    expect(resolveColorScheme('system', 'dark')).toBe('dark');
    expect(resolveColorScheme('system', 'light')).toBe('light');
    expect(resolveColorScheme('system', null)).toBe('light');
  });

  it('honours an explicit preference over the system', () => {
    expect(resolveColorScheme('dark', 'light')).toBe('dark');
    expect(resolveColorScheme('light', 'dark')).toBe('light');
  });

  it('returns the matching theme object', () => {
    expect(getTheme('dark').colors).toBe(darkColors);
    expect(getTheme('light').colors).toBe(lightColors);
  });
});
