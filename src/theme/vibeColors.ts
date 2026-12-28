/**
 * Colour identity of each experience ("vibe"). Data rows reference these by `colorToken`,
 * so adding a vibe means adding data plus (optionally) one entry here; unknown tokens fall
 * back to `default`. `gradient` is drawn over photos, `tint` marks it on light surfaces,
 * `glow` is its bright version for dark ones and `onGradient` is the text colour used on top of the gradient.
 */
export type VibeColor = {
  gradient: readonly [string, string];
  tint: string;
  glow: string;
  onGradient: string;
};

/** For icons on a `glow` badge. */
export const onVibeGlow = '#080D17';

export const vibeColors = {
  default: {
    gradient: ['#1F4E5A', '#14262E'],
    tint: '#1F4E5A',
    glow: '#5FB4C6',
    onGradient: '#FFFFFF',
  },
  sea: {
    gradient: ['#1D7A8C', '#0F4C6B'],
    tint: '#1D7A8C',
    glow: '#4CC9E0',
    onGradient: '#FFFFFF',
  },
  nightlife: {
    gradient: ['#6B2F8F', '#B23A7A'],
    tint: '#8E3486',
    glow: '#DB72E3',
    onGradient: '#FFFFFF',
  },
  culture: {
    gradient: ['#A8552E', '#7A4A2A'],
    tint: '#A8552E',
    glow: '#F0925E',
    onGradient: '#FFFFFF',
  },
  nature: {
    gradient: ['#3E7A45', '#2D5A35'],
    tint: '#3E7A45',
    glow: '#7CD488',
    onGradient: '#FFFFFF',
  },
  food: {
    gradient: ['#9C5418', '#8C3B1A'],
    tint: '#9C5418',
    glow: '#F5A94C',
    onGradient: '#FFFFFF',
  },
  romantic: {
    gradient: ['#B03A5B', '#7E2846'],
    tint: '#B03A5B',
    glow: '#FF7A9C',
    onGradient: '#FFFFFF',
  },
  wellness: {
    gradient: ['#4F7F78', '#2F5E5A'],
    tint: '#4F7F78',
    glow: '#7FD6C8',
    onGradient: '#FFFFFF',
  },
  shopping: {
    gradient: ['#7B5CA8', '#4E3C7A'],
    tint: '#7B5CA8',
    glow: '#B79BF5',
    onGradient: '#FFFFFF',
  },
  localLife: {
    gradient: ['#8A6A2F', '#5E4A22'],
    tint: '#8A6A2F',
    glow: '#E3BC62',
    onGradient: '#FFFFFF',
  },
  photography: {
    gradient: ['#3D5A80', '#283C57'],
    tint: '#3D5A80',
    glow: '#7FA9F0',
    onGradient: '#FFFFFF',
  },
  adventure: {
    gradient: ['#A34A1F', '#6E2F14'],
    tint: '#A34A1F',
    glow: '#FF8A4F',
    onGradient: '#FFFFFF',
  },
  cityDiscovery: {
    gradient: ['#4A5A78', '#2C3850'],
    tint: '#4A5A78',
    glow: '#8FA8DC',
    onGradient: '#FFFFFF',
  },
} as const satisfies Record<string, VibeColor>;

export type VibeColorToken = keyof typeof vibeColors;

function isVibeColorToken(token: string): token is VibeColorToken {
  return Object.hasOwn(vibeColors, token);
}

export function getVibeColor(token: string): VibeColor {
  return isVibeColorToken(token) ? vibeColors[token] : vibeColors.default;
}
