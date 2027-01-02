import { Stack } from 'expo-router';

import { useSettingsStore } from '@/store';
import { useAppTheme } from '@/theme';

/** The screen the root stack falls back to (and that deep links stack on top of). */
export const ROOT_ANCHOR = '(tabs)';

/**
 * Root navigator. Onboarding is shown once: until it is completed the detail screens, the
 * area step and the preferences modal redirect to it, and so do the tabs (from `TabsLayout`; the anchor
 * must stay unguarded on first render). Afterwards onboarding redirects to the tabs.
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
      <Stack.Screen name={ROOT_ANCHOR} />
      <Stack.Protected guard={hasSeenOnboarding} redirectTo="onboarding">
        <Stack.Screen name="search" />
        <Stack.Screen name="surprise" />
        <Stack.Screen name="share-plan" />
        <Stack.Screen name="trip" />
        <Stack.Screen name="preferences" options={{ presentation: 'modal' }} />
        <Stack.Screen name="city/[cityId]" />
        <Stack.Screen name="route/[routeId]" />
        <Stack.Screen name="experience/[experienceId]" />
        <Stack.Screen name="region/[area]" />
      </Stack.Protected>
    </Stack>
  );
}
