import * as SplashScreen from 'expo-splash-screen';

import { AppProviders, RootErrorBoundary, RootStack, useAppBootstrap } from '@/lib';

void SplashScreen.preventAutoHideAsync();

export { RootErrorBoundary as ErrorBoundary };

export default function RootLayout() {
  const isReady = useAppBootstrap();
  if (!isReady) {
    return null;
  }
  return (
    <AppProviders>
      <RootStack />
    </AppProviders>
  );
}
