/**
 * Colour palettes. The app is dark by default: near-black navy, blue-grey cards, white titles
 * and one coral accent. The light palette is the same idea on cool white, for those who
 * choose it. Every text colour below meets
 * WCAG AA (≥ 4.5:1) against `background`, `surface` and `surfaceMuted` of its own mode.
 */
export type ColorPalette = {
  background: string;
  surface: string;
  surfaceMuted: string;
  surfaceInverse: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  primary: string;
  primaryPressed: string;
  primaryMuted: string;
  onPrimary: string;
  accent: string;
  accentMuted: string;
  onAccent: string;
  border: string;
  borderStrong: string;
  error: string;
  errorMuted: string;
  success: string;
  successMuted: string;
  warning: string;
  skeleton: string;
  skeletonHighlight: string;
  overlay: string;
  shadow: string;
  disabled: string;
  onDisabled: string;
  transparent: string;
  /** Text and icons on top of a photo; always light, whatever the theme. */
  onImage: string;
  /** Photo darkening where text sits (keeps onImage at WCAG AA even on a white photo). */
  scrimSoft: string;
  /** Photo darkening at the edges, behind the status bar and the scroll cue. */
  scrimStrong: string;
  /** Barely-there darkening at the top of a photo card, where no text sits. */
  scrimFaint: string;
};

export const lightColors: ColorPalette = {
  background: '#F5F7FA',
  surface: '#FFFFFF',
  surfaceMuted: '#E9EDF3',
  surfaceInverse: '#080D17',
  textPrimary: '#0E1726',
  textSecondary: '#3C4A5C',
  textMuted: '#566476',
  textInverse: '#F7F8FA',
  primary: '#A8432A',
  primaryPressed: '#8C3621',
  primaryMuted: '#FBE3DB',
  onPrimary: '#FFFFFF',
  accent: '#A8432A',
  accentMuted: '#FBE3DB',
  onAccent: '#FFFFFF',
  border: '#D7DEE7',
  borderStrong: '#758396',
  error: '#B3261E',
  errorMuted: '#F9DEDC',
  success: '#256B43',
  successMuted: '#D9F0E1',
  warning: '#7A5200',
  skeleton: '#DFE5EC',
  skeletonHighlight: '#EDF1F6',
  overlay: 'rgba(8, 13, 23, 0.55)',
  shadow: '#080D17',
  disabled: '#DDE3EB',
  onDisabled: '#4C5868',
  transparent: 'transparent',
  onImage: '#F7F5F0',
  scrimSoft: 'rgba(8, 20, 26, 0.62)',
  scrimStrong: 'rgba(8, 20, 26, 0.75)',
  scrimFaint: 'rgba(8, 20, 26, 0.12)',
};

export const darkColors: ColorPalette = {
  background: '#080D17',
  surface: '#172331',
  surfaceMuted: '#1E2D3E',
  surfaceInverse: '#F7F8FA',
  textPrimary: '#F7F8FA',
  textSecondary: '#B4BFCC',
  textMuted: '#93A1B2',
  textInverse: '#080D17',
  primary: '#FA8062',
  primaryPressed: '#FB9A81',
  primaryMuted: '#3A2620',
  onPrimary: '#080D17',
  accent: '#FA8062',
  accentMuted: '#3A2620',
  onAccent: '#080D17',
  border: '#1C2A3A',
  borderStrong: '#6B7F95',
  error: '#F2B8B5',
  errorMuted: '#4A2321',
  success: '#86D3A3',
  successMuted: '#1C3A2A',
  warning: '#F0C46A',
  skeleton: '#172331',
  skeletonHighlight: '#233447',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: '#000000',
  disabled: '#1B2838',
  onDisabled: '#93A1B2',
  transparent: 'transparent',
  onImage: '#F7F5F0',
  scrimSoft: 'rgba(8, 20, 26, 0.62)',
  scrimStrong: 'rgba(8, 20, 26, 0.75)',
  scrimFaint: 'rgba(8, 20, 26, 0.12)',
};
