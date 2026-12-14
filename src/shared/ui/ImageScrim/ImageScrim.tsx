import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '@/theme';

import { styles } from './ImageScrim.styles';

export type ImageScrimProps = { testID?: string };

/** Stops: strong behind the status bar, soft where text sits, strong again at the bottom. */
const LOCATIONS = [0, 0.25, 0.75, 1] as const;

/**
 * Darkens a photo so `onImage` text stays readable (WCAG AA even on a white photo).
 * Place it over the image and under the text; it ignores touches and screen readers.
 */
export function ImageScrim({ testID }: ImageScrimProps) {
  const { colors } = useAppTheme();
  return (
    <LinearGradient
      colors={[colors.scrimStrong, colors.scrimSoft, colors.scrimSoft, colors.scrimStrong]}
      locations={LOCATIONS}
      style={styles.fill}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      {...(testID !== undefined && { testID })}
    />
  );
}
