/**
 * The globe is always set in space, whatever the app theme: a dark starry sky and a
 * photographic globe (see `earthShader.ts`), with glowing pins. Text on it uses `onImage`.
 */
export const globeColors = {
  space: '#03070F',
  /** A faint cloud of light across the sky. */
  spaceGlow: '#0B1A2C',
  star: '#DCE8F5',
  /** The globe while its photographs load; the shader draws the rest. */
  ocean: '#0A1626',
  pin: '#FA8062',
  pinHalo: '#FA8062',
  callout: '#F7F5F0',
  /** The round scroll button on the globe card, and its arrow. */
  cue: '#FFFFFF',
  onCue: '#080D17',
  /** Frosted glass over the globe: see-through, with a light rim and a sheen on top. */
  glass: 'rgba(10, 24, 38, 0.55)',
  glassBorder: 'rgba(207, 230, 255, 0.30)',
  glassSheen: 'rgba(255, 255, 255, 0.12)',
} as const;

export type GlobeColor = keyof typeof globeColors;
