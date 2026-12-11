import { View } from 'react-native';

import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { useFormatDuration } from '@/shared/hooks';
import { DetailLayout, ListRow, Section, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { useExperience } from '../hooks/useExperience';

import { makeStyles } from './ExperienceDetailScreen.styles';

import type { Experience } from '@/data';

function ExperienceDetailContent({ experience }: { experience: Experience }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  return (
    <>
      <Image
        source={experience.imageUrl}
        placeholder={experience.blurhash === undefined ? null : { blurhash: experience.blurhash }}
        contentFit="cover"
        transition={theme.motion.durationBase}
        style={styles.cover}
        accessible={false}
      />
      <Text variant="h1" accessibilityRole="header">
        {tc(experience.titleKey)}
      </Text>
      <View style={styles.facts}>
        <View style={styles.fact}>
          <ListRow
            icon="time-outline"
            title={t('experience.duration')}
            subtitle={formatDuration(experience.durationMinutes)}
          />
        </View>
        <View style={styles.fact}>
          <ListRow
            icon="wallet-outline"
            title={t('experience.price')}
            subtitle={t(`experience.priceLevels.${experience.priceLevel}`)}
          />
        </View>
      </View>
      <Section title={t('experience.sections.about')}>
        <Text variant="body">{tc(experience.descriptionKey)}</Text>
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
  const router = useRouter();
  const query = useExperience(experienceId);
  return (
    <DetailLayout
      query={query}
      onBackPress={router.back}
      notFoundTitle={t('experience.notFound.title')}
      notFoundMessage={t('experience.notFound.message')}
    >
      {(experience) => <ExperienceDetailContent experience={experience} />}
    </DetailLayout>
  );
}
