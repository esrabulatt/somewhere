import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useThemedStyles } from '@/theme';

import { IconButton } from '../IconButton';
import { Text } from '../Text';

import { makeStyles } from './Header.styles';

import type { ReactNode } from 'react';

export type HeaderProps = {
  title?: string;
  subtitle?: string;
  onBackPress?: () => void;
  right?: ReactNode;
};

export function Header({ title, subtitle, onBackPress, right }: HeaderProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root}>
      <View style={styles.side}>
        {onBackPress && (
          <IconButton
            icon="chevron-back"
            accessibilityLabel={t('common.actions.back')}
            accessibilityHint={t('common.a11y.backHint')}
            onPress={onBackPress}
          />
        )}
      </View>
      <View style={styles.titleWrap}>
        {title !== undefined && (
          <Text variant="h3" numberOfLines={2}>
            {title}
          </Text>
        )}
        {subtitle !== undefined && (
          <Text variant="caption" color="secondary">
            {subtitle}
          </Text>
        )}
      </View>
      <View style={styles.side}>{right}</View>
    </View>
  );
}
