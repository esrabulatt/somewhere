import { ActivityIndicator, Pressable } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useAppTheme, useThemedStyles } from '@/theme';

import { Text } from '../Text';

import { makeStyles } from './Button.styles';

import type { ButtonVariant } from './Button.styles';
import type { TextColor } from '../Text';
import type { IconName } from '@/shared/types';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  icon?: IconName;
  isDisabled?: boolean;
  isLoading?: boolean;
  isFullWidth?: boolean;
  isCompact?: boolean;
  accessibilityHint?: string;
  testID?: string;
};

const LABEL_COLOR: Record<ButtonVariant, TextColor> = {
  primary: 'onPrimary',
  secondary: 'primary',
  ghost: 'brand',
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  isDisabled = false,
  isLoading = false,
  isFullWidth = false,
  isCompact = false,
  accessibilityHint,
  testID,
}: ButtonProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isInactive = isDisabled || isLoading;
  const labelColor: TextColor = isInactive ? 'muted' : LABEL_COLOR[variant];
  const iconColor = isInactive ? theme.colors.onDisabled : theme.colors[labelColorToken(variant)];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isInactive, busy: isLoading }}
      disabled={isInactive}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles[`${variant}Pressed`],
        isInactive && (variant === 'ghost' ? styles.ghostDisabled : styles.disabled),
        isFullWidth && styles.fullWidth,
        isCompact && styles.compact,
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={theme.colors.onDisabled} />
      ) : (
        icon && <Ionicons name={icon} size={theme.sizes.iconMd} color={iconColor} />
      )}
      <Text variant="label" color={labelColor}>
        {label}
      </Text>
    </Pressable>
  );
}

function labelColorToken(variant: ButtonVariant): 'onPrimary' | 'textPrimary' | 'primary' {
  switch (variant) {
    case 'primary':
      return 'onPrimary';
    case 'secondary':
      return 'textPrimary';
    case 'ghost':
      return 'primary';
  }
}
