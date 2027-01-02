import * as SplashScreen from 'expo-splash-screen';

import { useOfflineJourney } from '@/features/journey';
import { AppProviders, RootErrorBoundary, ROOT_ANCHOR, RootStack, useAppBootstrap } from '@/lib';

void SplashScreen.preventAutoHideAsync();

export { RootErrorBoundary as ErrorBoundary };

export const unstable_settings = { anchor: ROOT_ANCHOR };

export default function RootLayout() {
  const isReady = useAppBootstrap();
  useOfflineJourney();
  if (!isReady) {
    return null;
  }
  return (
    <AppProviders>
      <RootStack />
    </AppProviders>
  );
}
