import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Section, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { FactPhoto } from './FactPhoto';
import { SEASON_PHOTOS, STAY_PHOTO } from './factPhotos';

import { makeStyles } from './CityFacts.styles';

import type { City } from '@/data';

/** When to go and for how long, each answer on a photo; a screen reader hears one sentence. */
export function CityFacts({ city }: { city: City }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const { bestSeasons, recommendedDays } = city;
  const seasons = bestSeasons.map((season) => ({
    season,
    name: t(`travel.season.${season}`),
    months: t(`city.facts.months.${season}`),
  }));
  const seasonLabel = t('city.facts.seasons');
  const seasonValue =
    seasons.map(({ name, months }) => `${name} (${months})`).join(', ') || t('city.unknown');
  const stayLabel = t('city.facts.days');
  const stayValue =
    recommendedDays === undefined ? t('city.unknown') : t('city.facts.dayRange', recommendedDays);
  const isInRow = seasons.length === 1;
  const factStyle = [styles.fact, isInRow && styles.factInRow];
  return (
    <Section title={t('city.sections.facts')}>
      <View style={[styles.facts, isInRow && styles.factsInRow]}>
        <View accessible accessibilityLabel={`${seasonLabel}: ${seasonValue}`} style={factStyle}>
          <Text variant="label" color="secondary">
            {seasonLabel}
          </Text>
          {seasons.length === 0 ? (
            <Text variant="h3">{seasonValue}</Text>
          ) : (
            <View style={styles.tiles}>
              {seasons.map(({ season, name, months }) => (
                <FactPhoto
                  key={season}
                  imageUrl={SEASON_PHOTOS[season]}
                  title={name}
                  caption={months}
                  isHalf={seasons.length === 4}
                />
              ))}
            </View>
          )}
        </View>
        <View accessible accessibilityLabel={`${stayLabel}: ${stayValue}`} style={factStyle}>
          <Text variant="label" color="secondary">
            {stayLabel}
          </Text>
          {recommendedDays === undefined ? (
            <Text variant="h3">{stayValue}</Text>
          ) : (
            <View style={styles.tiles}>
              <FactPhoto imageUrl={STAY_PHOTO} title={stayValue} isLarge />
            </View>
          )}
        </View>
      </View>
    </Section>
  );
}
