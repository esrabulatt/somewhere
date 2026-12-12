import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { useAppTheme, useThemedStyles } from '@/theme';

import { Text } from '../Text';

import { makeStyles } from './PlaceMap.styles';

import type { PlaceMapProps } from './PlaceMap.types';

/** react-native-maps has no web build, so the browser shows the map's summary instead. */
export function PlaceMap({ points, accessibilityLabel, testID }: PlaceMapProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  if (points.length === 0) {
    return null;
  }
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={[styles.root, styles.fallback]}
      {...(testID !== undefined && { testID })}
    >
      <Ionicons name="map-outline" size={theme.sizes.iconXl} color={theme.colors.textMuted} />
      <Text variant="label" isCentered>
        {accessibilityLabel}
      </Text>
      <Text variant="caption" color="secondary" isCentered>
        {t('common.mapWebFallback')}
      </Text>
    </View>
  );
}
