import { Pressable } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './IconButton.styles';

import type { IconName } from '@/shared/types';

export type IconButtonProps = {
  icon: IconName;
  /** Required: icon-only controls have no visible text for screen readers. */
  accessibilityLabel: string;
  onPress: () => void;
  accessibilityHint?: string;
  isSelected?: boolean;
  isFilled?: boolean;
  isDisabled?: boolean;
  color?: string;
  testID?: string;
};

export function IconButton({
  icon,
  accessibilityLabel,
  onPress,
  accessibilityHint,
  isSelected,
  isFilled = false,
  isDisabled = false,
  color,
  testID,
}: IconButtonProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{
        ...(isSelected !== undefined && { selected: isSelected }),
        ...(isDisabled && { disabled: true }),
      }}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        isFilled ? styles.filled : styles.plain,
        pressed && styles.pressed,
      ]}
    >
      <Ionicons
        name={icon}
        size={theme.sizes.iconLg}
        color={isDisabled ? theme.colors.textMuted : (color ?? theme.colors.textPrimary)}
      />
    </Pressable>
  );
}
