import { Pressable } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useAppTheme, useThemedStyles } from '@/theme';

import { Text } from '../Text';

import { makeStyles } from './Chip.styles';

import type { IconName } from '@/shared/types';

export type ChipProps = {
  label: string;
  isSelected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  isDisabled?: boolean;
  accessibilityHint?: string;
  testID?: string;
};

export function Chip({
  label,
  isSelected = false,
  onPress,
  icon,
  isDisabled = false,
  accessibilityHint,
  testID,
}: ChipProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const foreground = isSelected ? theme.colors.onPrimary : theme.colors.textPrimary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ selected: isSelected, disabled: isDisabled }}
      disabled={isDisabled || !onPress}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        isSelected && styles.selected,
        pressed && (isSelected ? styles.selectedPressed : styles.pressed),
        isDisabled && styles.disabled,
      ]}
    >
      {icon && <Ionicons name={icon} size={theme.sizes.iconSm} color={foreground} />}
      <Text variant="bodySmall" color={isSelected ? 'onPrimary' : 'primary'}>
        {label}
      </Text>
    </Pressable>
  );
}
