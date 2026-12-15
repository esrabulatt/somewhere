import { render } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@/theme';

import type { ThemePreference } from '@/theme';
import type { RenderResult } from '@testing-library/react-native';
import type { ReactElement } from 'react';

const SAFE_AREA_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

type Options = { theme?: ThemePreference };

/** Renders UI inside the providers every screen has at runtime. */
export function renderWithProviders(
  ui: ReactElement,
  { theme = 'light' }: Options = {},
): Promise<RenderResult> {
  return render(
    <GestureHandlerRootView>
      <SafeAreaProvider initialMetrics={SAFE_AREA_METRICS}>
        <ThemeProvider preference={theme}>{ui}</ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>,
  );
}
