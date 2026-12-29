import * as SplashScreen from 'expo-splash-screen';

import { useRestoreSession } from '@/features/account';
import { AppProviders, RootErrorBoundary, ROOT_ANCHOR, RootStack, useAppBootstrap } from '@/lib';

void SplashScreen.preventAutoHideAsync();

export { RootErrorBoundary as ErrorBoundary };

export const unstable_settings = { anchor: ROOT_ANCHOR };

export default function RootLayout() {
  const isReady = useAppBootstrap();
  useRestoreSession();
  if (!isReady) {
    return null;
  }
  return (
    <AppProviders>
      <RootStack />
    </AppProviders>
  );
}
