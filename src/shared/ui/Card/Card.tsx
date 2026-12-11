import { Pressable, View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { makeStyles } from './Card.styles';

import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export type CardProps = {
  children: ReactNode;
  /** Makes the whole card a button. Requires an accessibilityLabel. */
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  isPadded?: boolean;
  isMuted?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function Card({
  children,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  isPadded = true,
  isMuted = false,
  style,
  testID,
}: CardProps) {
  const styles = useThemedStyles(makeStyles);
  const baseStyle = [styles.base, isPadded && styles.padded, isMuted && styles.muted, style];

  if (!onPress) {
    return (
      <View style={baseStyle} testID={testID}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [baseStyle, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  );
}
