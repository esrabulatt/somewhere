import { createContext, useContext, useMemo } from 'react';

import { useColorScheme } from 'react-native';

import { getTheme, lightTheme, resolveColorScheme } from './theme';

import type { Theme, ThemePreference } from './theme';
import type { ReactNode } from 'react';

// The default value lets components render outside the provider (e.g. the root ErrorBoundary).
const ThemeContext = createContext<Theme>(lightTheme);

export type ThemeProviderProps = {
  preference: ThemePreference;
  children: ReactNode;
};

export function ThemeProvider({ preference, children }: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const scheme = resolveColorScheme(preference, systemScheme);
  return <ThemeContext.Provider value={getTheme(scheme)}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): Theme {
  return useContext(ThemeContext);
}

/**
 * Builds a theme-dependent StyleSheet once per theme. Pair it with a `makeStyles(theme)`
 * function exported from the component's `*.styles.ts` file.
 */
export function useThemedStyles<T>(makeStyles: (theme: Theme) => T): T {
  const theme = useAppTheme();
  return useMemo(() => makeStyles(theme), [makeStyles, theme]);
}
