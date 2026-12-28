import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '@/theme';

import { styles } from './ImageScrim.styles';

export type ImageScrimProps = {
  /**
   * `cover` (full-screen photo): strong behind the status bar, soft where text sits, strong
   * at the bottom. `bottom` (photo card): nearly clear at the top, darkest under the text.
   */
  variant?: 'cover' | 'bottom';
  testID?: string;
};

const COVER_LOCATIONS = [0, 0.25, 0.75, 1] as const;
/** The top of a card stays clear; its text starts below the middle, on `scrimSoft` or darker. */
const BOTTOM_LOCATIONS = [0, 0.22, 0.48, 1] as const;

/**
 * Darkens a photo so `onImage` text stays readable (WCAG AA even on a white photo).
 * Place it over the image and under the text; it ignores touches and screen readers.
 */
export function ImageScrim({ variant = 'cover', testID }: ImageScrimProps) {
  const { colors } = useAppTheme();
  const isCover = variant === 'cover';
  return (
    <LinearGradient
      colors={
        isCover
          ? [colors.scrimStrong, colors.scrimSoft, colors.scrimSoft, colors.scrimStrong]
          : [colors.scrimFaint, colors.scrimFaint, colors.scrimSoft, colors.scrimStrong]
      }
      locations={isCover ? COVER_LOCATIONS : BOTTOM_LOCATIONS}
      style={styles.fill}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...(testID !== undefined && { testID })}
    />
  );
}
