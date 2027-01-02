import { View } from 'react-native';

import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { plannedStops } from '@/features/planner';
import { useContentTranslation } from '@/lib';
import { LINKS } from '@/shared/constants';
import { ImageScrim, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { useCountdownText } from '../hooks/useCountdownText';

import { makeStyles } from './PlanCard.styles';

import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';
import type { Ref } from 'react';
import type { ViewInstance } from 'react-native';

const MAX_STOPS = 5;

type PlanCardProps = {
  city: City;
  plan: Pick<TripPlan, 'itinerary' | 'startDate'>;
  onPhotoSettled: () => void;
  ref: Ref<ViewInstance>;
};

/** The journey as a picture the size of a story. Text keeps its size, so nothing is cut off. */
export function PlanCard({ city, plan, onPhotoSettled, ref }: PlanCardProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const length = plan.itinerary.length;
  const countdown = useCountdownText(plan.startDate, length);
  const stops = plannedStops(plan.itinerary).slice(0, MAX_STOPS);
  return (
    <View
      ref={ref}
      collapsable={false}
      accessible
      accessibilityLabel={t('planCard.preview', { city: city.name })}
      style={styles.card}
      testID="plan-card"
    >
      <Image
        source={city.coverImageUrl}
        contentFit="cover"
        onLoadEnd={onPhotoSettled}
        style={styles.image}
        testID="plan-card-photo"
      />
      <ImageScrim />
      <View style={styles.top}>
        <Text variant="label" color="onImage" maxFontSizeMultiplier={1}>
          {t('home.brand')}
        </Text>
        {countdown !== null && (
          <View style={styles.badge}>
            <Text variant="caption" color="onPrimary" maxFontSizeMultiplier={1}>
              {countdown}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.bottom}>
        <Text variant="eyebrow" color="onImage" maxFontSizeMultiplier={1}>
          {`${city.region}, ${tc(countryContentKey(city.countryCode))}`}
        </Text>
        <Text
          variant="display"
          color="onImage"
          maxFontSizeMultiplier={1}
          numberOfLines={2}
          adjustsFontSizeToFit
        >
          {city.name}
        </Text>
        {length > 0 && (
          <Text variant="label" color="onImage" maxFontSizeMultiplier={1}>
            {t('journey.length', { count: length })}
          </Text>
        )}
        <View style={styles.stops}>
          {stops.map((stop) => (
            <View key={stop.key} style={styles.stop}>
              <View style={styles.dot} />
              <Text
                variant="bodySmall"
                color="onImage"
                maxFontSizeMultiplier={1}
                numberOfLines={1}
                style={styles.stopName}
              >
                {stop.name}
              </Text>
            </View>
          ))}
        </View>
        <Text variant="caption" color="onImage" maxFontSizeMultiplier={1} style={styles.credit}>
          {t('planCard.credit', { link: LINKS.photoCredits.replace('https://', '') })}
        </Text>
      </View>
    </View>
  );
}
