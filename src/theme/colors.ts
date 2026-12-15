/**
 * Colour palettes. The PDF guide asks for a trustworthy dark petrol / navy main tone,
 * off-white neutral surfaces and one restrained accent. Every text colour below meets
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
  background: '#F7F5F0',
  surface: '#FFFFFF',
  surfaceMuted: '#EFECE5',
  surfaceInverse: '#14262E',
  textPrimary: '#14262E',
  textSecondary: '#3F5058',
  textMuted: '#5C6B71',
  textInverse: '#F7F5F0',
  primary: '#1F4E5A',
  primaryPressed: '#173C46',
  primaryMuted: '#DCE8EA',
  onPrimary: '#FFFFFF',
  accent: '#A44F2B',
  accentMuted: '#F6E3D8',
  onAccent: '#FFFFFF',
  border: '#DCD7CC',
  borderStrong: '#8C8576',
  error: '#B3261E',
  errorMuted: '#F9DEDC',
  success: '#256B43',
  successMuted: '#D9F0E1',
  warning: '#7A5200',
  skeleton: '#E6E2D9',
  skeletonHighlight: '#F1EEE7',
  overlay: 'rgba(20, 38, 46, 0.55)',
  shadow: '#0B1A20',
  disabled: '#E3DFD6',
  onDisabled: '#525D62',
  transparent: 'transparent',
  onImage: '#F7F5F0',
  scrimSoft: 'rgba(8, 20, 26, 0.62)',
  scrimStrong: 'rgba(8, 20, 26, 0.75)',
  scrimFaint: 'rgba(8, 20, 26, 0.12)',
};

export const darkColors: ColorPalette = {
  background: '#0E1A1F',
  surface: '#16252B',
  surfaceMuted: '#1E3038',
  surfaceInverse: '#F2EFE8',
  textPrimary: '#F2EFE8',
  textSecondary: '#C3CDD0',
  textMuted: '#9AA8AC',
  textInverse: '#14262E',
  primary: '#86C0CC',
  primaryPressed: '#A3D2DB',
  primaryMuted: '#1F3F47',
  onPrimary: '#0E1A1F',
  accent: '#E89A76',
  accentMuted: '#3D2A22',
  onAccent: '#0E1A1F',
  border: '#2B3E45',
  borderStrong: '#647A82',
  error: '#F2B8B5',
  errorMuted: '#4A2321',
  success: '#86D3A3',
  successMuted: '#1C3A2A',
  warning: '#F0C46A',
  skeleton: '#1E3038',
  skeletonHighlight: '#28404A',
  overlay: 'rgba(0, 0, 0, 0.6)',
  shadow: '#000000',
  disabled: '#24363D',
  onDisabled: '#A3AFB3',
  transparent: 'transparent',
  onImage: '#F7F5F0',
  scrimSoft: 'rgba(8, 20, 26, 0.62)',
  scrimStrong: 'rgba(8, 20, 26, 0.75)',
  scrimFaint: 'rgba(8, 20, 26, 0.12)',
};
