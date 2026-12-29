import { memo } from 'react';

import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useContentTranslation } from '@/lib';
import { Card, FavoriteButton, ProgressBar, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { useFavoriteToggle } from '@/store';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityResultCard.styles';

import type { RecommendationResult } from '@/features/recommendations';

export type CityResultCardProps = {
  result: RecommendationResult;
  /** Already-translated reasons, best first. */
  reasons: readonly string[];
  /** Titles of the picked experiences this city fits well. */
  matches: readonly string[];
  onPress: (cityId: string) => void;
};

const VISIBLE_REASONS = 2;

function CityResultCardComponent({ result, reasons, matches, onPress }: CityResultCardProps) {
  const { t, i18n } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { city, matchScore, estimate } = result;
  const [isSaved, toggleSaved] = useFavoriteToggle('city', city.id);
  const place = `${city.region}, ${tc(countryContentKey(city.countryCode))}`;
  const cost =
    estimate === null
      ? null
      : t('results.cost', {
          amount: formatMoney(estimate.amount, i18n.language),
          count: estimate.days,
        });

  // The heart sits beside the card, not inside it: a button cannot hold another button.
  return (
    <View>
      <Card
        isPadded={false}
        onPress={() => onPress(city.id)}
        accessibilityLabel={[
          city.name,
          place,
          t('results.matchA11y', { score: matchScore }),
          cost,
          ...matches,
        ]
          .filter((part) => part !== null)
          .join(', ')}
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
          <Text variant="bodySmall">{tc(city.summaryKey)}</Text>
          {matches.length > 0 && (
            <View style={styles.matches}>
              {matches.map((match) => (
                <View key={match} style={styles.match}>
                  <Text variant="caption" color="primary">
                    {match}
                  </Text>
                </View>
              ))}
            </View>
          )}
          {cost !== null && (
            <View style={styles.cost} testID={`result-${city.id}-cost`}>
              <Ionicons
                name="wallet-outline"
                size={theme.sizes.iconSm}
                color={theme.colors.textSecondary}
              />
              <Text variant="label" color="primary">
                {cost}
              </Text>
            </View>
          )}
          <ProgressBar
            value={matchScore}
            accessibilityLabel={t('results.matchA11y', { score: matchScore })}
          />
          {reasons.length > 0 && (
            <Text variant="label" color="primary">
              {t('results.why')}
            </Text>
          )}
          {reasons.slice(0, VISIBLE_REASONS).map((reason, index) => (
            <View key={`${index}:${reason}`} style={styles.reason}>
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
      <View style={styles.save}>
        <FavoriteButton
          isSaved={isSaved}
          onToggle={toggleSaved}
          itemName={city.name}
          isFilled
          testID={`save-${city.id}`}
        />
      </View>
    </View>
  );
}

export const CityResultCard = memo(CityResultCardComponent);
