import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemedStyles } from '@/theme';

import { makeStyles } from './ActionBar.styles';

import type { ReactNode } from 'react';

export type ActionBarProps = {
  children: ReactNode;
  testID?: string;
};

/** A bar pinned to the bottom of a screen, above the home indicator, for its main actions. */
export function ActionBar({ children, testID }: ActionBarProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <SafeAreaView edges={['bottom']} style={styles.root} testID={testID}>
      {children}
    </SafeAreaView>
  );
}
