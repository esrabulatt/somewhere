import { useCallback, useState } from 'react';

import { View } from 'react-native';

import { usePathname } from 'expo-router';

import { useSettingsStore } from '@/store';

import { LaunchCover } from '../LaunchCover';
import { LaunchCoverContext } from './launchCoverContext';

import { styles } from './LaunchGate.styles';

import type { ReactNode } from 'react';

export type LaunchGateProps = { children: ReactNode };

const HOME_PATH = '/';

/** `launch`: shown at start-up; `returning`: pulled back down from Discover. */
type CoverState = 'hidden' | 'launch' | 'returning';

/**
 * Shows the moving cover over the app once per launch. Not on the first launch (the
 * onboarding landing opens with the same cover) and not when a link opened a deeper screen.
 * Swiping it up reveals Discover; pulling Discover's banner down brings it back
 * (`useShowLaunchCover`). While the cover is up, the app behind it is hidden from screen readers.
 */
export function LaunchGate({ children }: LaunchGateProps) {
  const pathname = usePathname();
  const [cover, setCover] = useState<CoverState>(() =>
    useSettingsStore.getState().hasSeenOnboarding && pathname === HOME_PATH ? 'launch' : 'hidden',
  );
  const showCover = useCallback(() => setCover('returning'), []);
  const hideCover = useCallback(() => setCover('hidden'), []);
  const isCoverVisible = cover !== 'hidden';
  return (
    <LaunchCoverContext value={showCover}>
      <View style={styles.root}>
        <View
          style={styles.root}
          accessibilityElementsHidden={isCoverVisible}
          importantForAccessibility={isCoverVisible ? 'no-hide-descendants' : 'auto'}
        >
          {children}
        </View>
        {isCoverVisible ? (
          <LaunchCover isReturning={cover === 'returning'} onDismiss={hideCover} />
        ) : null}
      </View>
    </LaunchCoverContext>
  );
}
