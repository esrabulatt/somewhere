import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './Screen.styles';

import type { ReactNode } from 'react';
import type { Edge } from 'react-native-safe-area-context';

export type ScreenProps = {
  children: ReactNode;
  /** Safe-area edges to inset. Screens under a native header usually drop 'top'. */
  edges?: readonly Edge[];
  isPadded?: boolean;
  testID?: string;
};

const DEFAULT_EDGES: readonly Edge[] = ['top', 'bottom', 'left', 'right'];

/** Every screen's root: safe area, themed background and a matching status bar. */
export function Screen({ children, edges = DEFAULT_EDGES, isPadded = false, testID }: ScreenProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <SafeAreaView edges={edges} style={[styles.root, isPadded && styles.padded]} testID={testID}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      {children}
    </SafeAreaView>
  );
}
