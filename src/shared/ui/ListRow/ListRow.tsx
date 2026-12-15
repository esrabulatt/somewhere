import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { useAppTheme, useThemedStyles } from '@/theme';

import { Card } from '../Card';
import { Text } from '../Text';

import { makeStyles } from './ListRow.styles';

import type { IconName } from '@/shared/types';

export type ListRowProps = {
  title: string;
  subtitle?: string;
  /** A short emphasised line under the subtitle (a price, a duration). */
  detail?: string;
  icon?: IconName;
  /** Makes the row a button that opens something; adds a chevron. */
  onPress?: () => void;
  testID?: string;
};

/** A card row with an optional leading icon, used for lists of places, routes and stops. */
export function ListRow({ title, subtitle, detail, icon, onPress, testID }: ListRowProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const pressProps = onPress && {
    onPress,
    accessibilityLabel: [title, subtitle, detail].filter((part) => part !== undefined).join(', '),
    accessibilityHint: t('common.a11y.openDetailHint'),
  };
  return (
    <Card isPadded {...pressProps} {...(testID !== undefined && { testID })}>
      <View style={styles.row}>
        {icon && <Ionicons name={icon} size={theme.sizes.iconLg} color={theme.colors.primary} />}
        <View style={styles.text}>
          <Text variant="label">{title}</Text>
          {subtitle !== undefined && (
            <Text variant="caption" color="secondary">
              {subtitle}
            </Text>
          )}
          {detail !== undefined && (
            <Text variant="caption" color="accent">
              {detail}
            </Text>
          )}
        </View>
        {onPress && (
          <Ionicons
            name="chevron-forward"
            size={theme.sizes.iconMd}
            color={theme.colors.textMuted}
          />
        )}
      </View>
    </Card>
  );
}
