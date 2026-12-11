import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { Fraunces_700Bold } from '@expo-google-fonts/fraunces/700Bold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';

import { fontFamilies } from '@/theme';

/** Font map for `useFonts`; keys are the family names used by the typography tokens. */
export const APP_FONTS = {
  [fontFamilies.displaySemiBold]: Fraunces_600SemiBold,
  [fontFamilies.displayBold]: Fraunces_700Bold,
  [fontFamilies.bodyRegular]: Inter_400Regular,
  [fontFamilies.bodyMedium]: Inter_500Medium,
  [fontFamilies.bodySemiBold]: Inter_600SemiBold,
};
