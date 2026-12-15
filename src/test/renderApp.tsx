import { QueryClientProvider } from '@tanstack/react-query';
import { renderRouter } from 'expo-router/testing-library';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LaunchGate } from '@/features/onboarding';
import { RootStack, ROOT_ANCHOR } from '@/lib';
import { ThemeProvider } from '@/theme';

import { createTestQueryClient } from './queryWrapper';

import type { ThemePreference } from '@/theme';
import type { RenderRouterResult } from 'expo-router/testing-library';

export type RenderAppOptions = {
  theme?: Exclude<ThemePreference, 'system'>;
  /** Mount the launch cover like the real root layout does (off by default to keep tests short). */
  withLaunchCover?: boolean;
};

const SAFE_AREA_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

/**
 * The real root layout minus splash/font/i18n bootstrap (tests start with i18n ready),
 * with a fresh query client so cached data never leaks between tests.
 */
function createTestRootLayout({ theme = 'light', withLaunchCover = false }: RenderAppOptions) {
  return function TestRootLayout() {
    const client = createTestQueryClient();
    return (
      <GestureHandlerRootView>
        <SafeAreaProvider initialMetrics={SAFE_AREA_METRICS}>
          <QueryClientProvider client={client}>
            <ThemeProvider preference={theme}>
              {withLaunchCover ? (
                <LaunchGate>
                  <RootStack />
                </LaunchGate>
              ) : (
                <RootStack />
              )}
            </ThemeProvider>
          </QueryClientProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  };
}

/** Renders every route in `src/app` with the app's navigators, starting at `initialUrl`. */
export function renderApp(
  initialUrl = '/',
  options: RenderAppOptions = {},
): Promise<RenderRouterResult> {
  return renderRouter(
    {
      appDir: 'src/app',
      overrides: {
        _layout: {
          default: createTestRootLayout(options),
          unstable_settings: { anchor: ROOT_ANCHOR },
        },
      },
    },
    { initialUrl },
  );
}
