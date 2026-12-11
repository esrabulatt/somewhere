import { View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { Text } from '../Text';

import { makeStyles } from './Section.styles';

import type { ReactNode } from 'react';

export type SectionProps = {
  title: string;
  children: ReactNode;
};

/** A titled block of a detail screen; the title is a header for screen readers. */
export function Section({ title, children }: SectionProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root}>
      <Text variant="h2" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}
