import { Stack } from 'expo-router';

import { useAppTheme } from '@/theme';

/** Root navigator; screens get the themed background during native transitions. */
export function RootStack() {
  const theme = useAppTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    />
  );
}
