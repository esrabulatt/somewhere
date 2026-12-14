import * as SplashScreen from 'expo-splash-screen';

import { LaunchGate } from '@/features/onboarding';
import { AppProviders, RootErrorBoundary, ROOT_ANCHOR, RootStack, useAppBootstrap } from '@/lib';

void SplashScreen.preventAutoHideAsync();

export { RootErrorBoundary as ErrorBoundary };

export const unstable_settings = { anchor: ROOT_ANCHOR };

export default function RootLayout() {
  const isReady = useAppBootstrap();
  if (!isReady) {
    return null;
  }
  return (
    <AppProviders>
      <LaunchGate>
        <RootStack />
      </LaunchGate>
    </AppProviders>
  );
}
