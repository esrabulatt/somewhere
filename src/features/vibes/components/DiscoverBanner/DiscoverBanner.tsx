import { View } from 'react-native';

import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';

import { useShowLaunchCover } from '@/features/onboarding';
import { CoverCaption } from '@/shared/ui';
import { useThemedStyles } from '@/theme';
import discoverBanner from '@assets/images/landing-cover.jpg';

import { makeStyles } from './DiscoverBanner.styles';

/** Downward travel before pulling the banner brings the launch cover back. */
const PULL_OFFSET = 24;
/** Upward or sideways travel that leaves the drag to the list's own scrolling. */
const FAIL_OFFSET_Y = -8;
const FAIL_OFFSET_X = 24;

/**
 * Discover's photo banner. Pulling it down slides the launch cover back over the app, the
 * reverse of swiping the cover up (only where a cover exists).
 */
export function DiscoverBanner() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const showCover = useShowLaunchCover();
  const pullDown = usePanGesture({
    enabled: showCover !== null,
    activeOffsetY: PULL_OFFSET,
    failOffsetY: FAIL_OFFSET_Y,
    failOffsetX: [-FAIL_OFFSET_X, FAIL_OFFSET_X],
    runOnJS: true,
    onActivate: () => showCover?.(),
  });
  return (
    <GestureDetector gesture={pullDown}>
      <View style={styles.banner} testID="discover-banner">
        <Image source={discoverBanner} contentFit="cover" style={styles.image} accessible={false} />
        <CoverCaption
          eyebrow={t('vibes.selection.eyebrow')}
          title={t('vibes.selection.title')}
          titleVariant="h1"
        />
      </View>
    </GestureDetector>
  );
}
