import { useState } from 'react';

import { View } from 'react-native';

import { usePathname } from 'expo-router';

import { useSettingsStore } from '@/store';

import { LaunchCover } from '../LaunchCover';

import { styles } from './LaunchGate.styles';

import type { ReactNode } from 'react';

export type LaunchGateProps = { children: ReactNode };

const HOME_PATH = '/';

/**
 * Shows the moving cover over the app once per launch. Not on the first launch (the
 * onboarding landing opens with the same cover) and not when a link opened a deeper screen.
 * While the cover is up, the app behind it is hidden from screen readers.
 */
export function LaunchGate({ children }: LaunchGateProps) {
  const pathname = usePathname();
  const [isCoverVisible, setCoverVisible] = useState(
    () => useSettingsStore.getState().hasSeenOnboarding && pathname === HOME_PATH,
  );
  return (
    <View style={styles.root}>
      <View
        style={styles.root}
        accessibilityElementsHidden={isCoverVisible}
        importantForAccessibility={isCoverVisible ? 'no-hide-descendants' : 'auto'}
      >
        {children}
      </View>
      {isCoverVisible ? <LaunchCover onDismiss={() => setCoverVisible(false)} /> : null}
    </View>
  );
}
