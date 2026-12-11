import { Stack } from 'expo-router';

import { useSettingsStore } from '@/store';
import { useAppTheme } from '@/theme';

/** The screen the root stack falls back to (and that deep links stack on top of). */
export const ROOT_ANCHOR = '(tabs)';

/**
 * Root navigator. Onboarding is shown once: until it is completed every app screen is
 * protected and redirects to it, and afterwards onboarding itself redirects to the tabs.
 * Flipping `hasSeenOnboarding` is enough; Expo Router moves the user.
 */
export function RootStack() {
  const theme = useAppTheme();
  const hasSeenOnboarding = useSettingsStore((state) => state.hasSeenOnboarding);
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Protected guard={!hasSeenOnboarding} redirectTo={ROOT_ANCHOR}>
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
      </Stack.Protected>
      <Stack.Protected guard={hasSeenOnboarding} redirectTo="onboarding">
        <Stack.Screen name={ROOT_ANCHOR} />
        <Stack.Screen name="preferences" options={{ presentation: 'modal' }} />
        <Stack.Screen name="city/[cityId]" />
        <Stack.Screen name="route/[routeId]" />
        <Stack.Screen name="experience/[experienceId]" />
      </Stack.Protected>
    </Stack>
  );
}
