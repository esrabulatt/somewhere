import { memo } from 'react';

import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useContentTranslation } from '@/lib';
import { Card, ProgressBar, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityResultCard.styles';

import type { RecommendationResult } from '@/features/recommendations';

export type CityResultCardProps = {
  result: RecommendationResult;
  /** Already-translated reasons, best first. */
  reasons: readonly string[];
  onPress: (cityId: string) => void;
};

const VISIBLE_REASONS = 2;

function CityResultCardComponent({ result, reasons, onPress }: CityResultCardProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { city, matchScore } = result;
  const place = `${city.region}, ${tc(countryContentKey(city.countryCode))}`;

  return (
    <Card
      onPress={() => onPress(city.id)}
      accessibilityLabel={`${city.name}, ${place}, ${t('results.matchA11y', { score: matchScore })}`}
      accessibilityHint={t('common.a11y.openDetailHint')}
      testID={`result-${city.id}`}
    >
      <Image
        source={city.coverImageUrl}
        placeholder={city.blurhash === undefined ? null : { blurhash: city.blurhash }}
        contentFit="cover"
        transition={theme.motion.durationBase}
        style={styles.cover}
        accessible={false}
      />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={styles.title}>
            <Text variant="h2">{city.name}</Text>
            <Text variant="caption" color="secondary">
              {place}
            </Text>
          </View>
          <View style={styles.score}>
            <Text variant="label" color="brand">
              {t('results.match', { score: matchScore })}
            </Text>
          </View>
        </View>
        <ProgressBar
          value={matchScore}
          accessibilityLabel={t('results.matchA11y', { score: matchScore })}
        />
        {reasons.length > 0 && (
          <Text variant="label" color="primary">
            {t('results.why')}
          </Text>
        )}
        {reasons.slice(0, VISIBLE_REASONS).map((reason) => (
          <View key={reason} style={styles.reason}>
            <Ionicons
              name="checkmark-circle"
              size={theme.sizes.iconSm}
              color={theme.colors.success}
            />
            <Text variant="bodySmall" color="secondary" style={styles.reasonText}>
              {reason}
            </Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

export const CityResultCard = memo(CityResultCardComponent);
