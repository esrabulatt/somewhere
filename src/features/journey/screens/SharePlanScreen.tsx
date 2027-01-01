import { useRef, useState } from 'react';

import { ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useCity } from '@/features/cities';
import { useTripPlan } from '@/features/planner';
import { useGoBack } from '@/shared/hooks';
import { Button, Header, ListSkeleton, QueryView, Screen, Text } from '@/shared/ui';
import { shareImage } from '@/shared/utils';
import { useJourneyStore } from '@/store';
import { NightTheme, useThemedStyles } from '@/theme';

import { PlanCard } from '../components/PlanCard';
import { CARD_SIZE } from '../components/PlanCard.styles';

import { makeStyles } from './SharePlanScreen.styles';

import type { City } from '@/data';
import type { ViewInstance } from 'react-native';

/** A story's size in pixels. */
const PICTURE = { width: 1080, height: 1920 } as const;

function SharePlan({ city }: { city: City }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const plan = useTripPlan(city);
  const card = useRef<ViewInstance>(null);
  const [isPhotoSettled, setIsPhotoSettled] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const share = async () => {
    setIsSharing(true);
    const title = t('planCard.preview', { city: city.name });
    setHasFailed((await shareImage(card, PICTURE, title)) === 'failed');
    setIsSharing(false);
  };
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text variant="bodySmall" color="secondary" isCentered>
        {t('planCard.subtitle')}
      </Text>
      <NightTheme>
        <PlanCard
          ref={card}
          city={city}
          plan={plan}
          onPhotoSettled={() => setIsPhotoSettled(true)}
        />
      </NightTheme>
      {hasFailed && (
        <Text variant="bodySmall" color="error" accessibilityLiveRegion="polite">
          {t('planCard.failed')}
        </Text>
      )}
      <Button
        label={t('planCard.share')}
        icon="share-outline"
        onPress={() => void share()}
        isLoading={isSharing || !isPhotoSettled || plan.isRouteLoading}
        testID="plan-card-share"
      />
    </ScrollView>
  );
}

/** The journey as a picture, ready to share. */
export function SharePlanScreen() {
  const { t } = useTranslation();
  const goBack = useGoBack();
  const cityId = useJourneyStore((state) => state.activeCityId);
  const query = useCity(cityId ?? '');
  return (
    <Screen>
      <Header title={t('planCard.title')} onBackPress={goBack} />
      <QueryView
        query={query}
        loading={<ListSkeleton count={1} itemHeight={CARD_SIZE.height} />}
        empty={<Text variant="body">{t('journey.empty.title')}</Text>}
      >
        {(city) => <SharePlan city={city} />}
      </QueryView>
    </Screen>
  );
}
