import { useMemo } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { TravelNote, TravelTimes, useCityCentre } from '@/features/travel';
import { useContentTranslation } from '@/lib';
import { useFormatDuration, useGoBack } from '@/shared/hooks';
import { DetailLayout, FavoriteButton, ListRow, PlaceMap, Section, Text } from '@/shared/ui';
import { useFavoriteToggle } from '@/store';
import { useThemedStyles } from '@/theme';

import { useExperience } from '../hooks/useExperience';

import { makeStyles } from './ExperienceDetailScreen.styles';

import type { Experience } from '@/data';
import type { CoverImage, MapPoint } from '@/shared/ui';

function toCover(experience: Experience): CoverImage {
  return experience.blurhash === undefined
    ? { uri: experience.imageUrl }
    : { uri: experience.imageUrl, blurhash: experience.blurhash };
}

function SaveExperienceButton({ experienceId }: { experienceId: string }) {
  const [isSaved, toggle] = useFavoriteToggle('experience', experienceId);
  return <FavoriteButton isSaved={isSaved} onToggle={toggle} testID="experience-save" />;
}

function ExperienceDetailContent({ experience }: { experience: Experience }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  const centre = useCityCentre(experience.cityId);
  const title = tc(experience.titleKey);
  const points = useMemo<MapPoint[]>(
    () => [{ id: experience.id, title, coordinates: experience.coordinates }],
    [experience, title],
  );
  return (
    <>
      <Text variant="h1" accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.facts}>
        <View style={styles.fact}>
          <ListRow
            icon="time-outline"
            title={t('experience.duration')}
            subtitle={formatDuration(experience.durationMinutes)}
          />
        </View>
      </View>
      <Section title={t('experience.sections.about')}>
        <Text variant="body">{tc(experience.descriptionKey)}</Text>
      </Section>
      <Section title={t('experience.sections.location')}>
        <PlaceMap
          points={points}
          accessibilityLabel={t('experience.mapA11y', { title })}
          testID="experience-map"
        />
        {centre !== undefined && (
          <>
            <TravelTimes
              from={{ ...centre, name: t('travelTimes.centre') }}
              to={{ ...experience, name: title }}
              testID="experience-travel"
            />
            <TravelNote />
          </>
        )}
      </Section>
      {experience.tipsKeys.length > 0 && (
        <Section title={t('experience.sections.tips')}>
          {experience.tipsKeys.map((tipKey) => (
            <ListRow key={tipKey} icon="bulb-outline" title={tc(tipKey)} />
          ))}
        </Section>
      )}
    </>
  );
}

export function ExperienceDetailScreen({ experienceId }: { experienceId: string }) {
  const { t } = useTranslation();
  const goBack = useGoBack();
  const query = useExperience(experienceId);
  return (
    <DetailLayout
      query={query}
      onBackPress={goBack}
      notFoundTitle={t('experience.notFound.title')}
      notFoundMessage={t('experience.notFound.message')}
      renderActions={(experience) => <SaveExperienceButton experienceId={experience.id} />}
      getCover={toCover}
    >
      {(experience) => <ExperienceDetailContent experience={experience} />}
    </DetailLayout>
  );
}
