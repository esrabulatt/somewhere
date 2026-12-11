import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useAppTheme, useThemedStyles } from '@/theme';

import { Button } from '../Button';
import { Text } from '../Text';

import { makeStyles } from './EmptyState.styles';

import type { IconName } from '@/shared/types';

export type EmptyStateProps = {
  title: string;
  message?: string;
  icon?: IconName;
  actionLabel?: string;
  onActionPress?: () => void;
  /** Uses error colours; ErrorState builds on this. */
  isError?: boolean;
  testID?: string;
};

export function EmptyState({
  title,
  message,
  icon = 'compass-outline',
  actionLabel,
  onActionPress,
  isError = false,
  testID,
}: EmptyStateProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root} testID={testID}>
      <View
        style={[styles.iconWrap, isError && styles.iconWrapError]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Ionicons
          name={icon}
          size={theme.sizes.iconXl}
          color={isError ? theme.colors.error : theme.colors.primary}
        />
      </View>
      <View style={styles.content}>
        <Text variant="h2" isCentered>
          {title}
        </Text>
        {message !== undefined && (
          <Text color="secondary" isCentered>
            {message}
          </Text>
        )}
      </View>
      {actionLabel !== undefined && onActionPress && (
        <View style={styles.action}>
          <Button label={actionLabel} onPress={onActionPress} />
        </View>
      )}
    </View>
  );
}
