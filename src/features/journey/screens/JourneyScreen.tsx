import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useCity } from '@/features/cities';
import {
  BudgetSummary,
  DayPlan,
  PackingChecklist,
  plannedStops,
  useTripPlan,
} from '@/features/planner';
import { ROUTES } from '@/shared/constants';
import {
  Button,
  Card,
  EmptyState,
  ListSkeleton,
  QueryView,
  Screen,
  Section,
  Text,
} from '@/shared/ui';
import { useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { JourneyHero } from '../components/JourneyHero';

import { JOURNEY_SKELETON_HEIGHT, makeStyles } from './JourneyScreen.styles';

import type { City } from '@/data';

const SKELETON_COUNT = 3;

function NoJourney() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <EmptyState
      icon="map-outline"
      title={t('journey.empty.title')}
      message={t('journey.empty.message')}
      actionLabel={t('journey.empty.action')}
      onActionPress={() => router.navigate(ROUTES.explore)}
    />
  );
}

function JourneyPlan({ city }: { city: City }) {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const clearJourney = useJourneyStore((state) => state.clearJourney);
  const plan = useTripPlan(city);
  const openCity = () => router.push(ROUTES.city(city.id));
  const stopCount = plannedStops(plan.itinerary).length;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <JourneyHero city={city} plan={plan} onPress={openCity} />
      <Section title={t('journey.budgetTitle')}>
        <Card>
          {plan.cost === null ? (
            <Text variant="bodySmall" color="secondary">
              {t('planner.budget.unknown')}
            </Text>
          ) : (
            <BudgetSummary cost={plan.cost} fit={plan.fit} />
          )}
        </Card>
      </Section>
      {plan.itinerary.length > 0 && (
        <Section title={t('journey.planTitle')}>
          <Text variant="bodySmall" color="secondary">
            {t('journey.planStops', { count: stopCount })}
          </Text>
          <View style={styles.days}>
            {plan.itinerary.map((day) => (
              <DayPlan key={day.dayNumber} day={day} />
            ))}
          </View>
        </Section>
      )}
      <Section title={t('journey.packingTitle')}>
        <Card>
          <PackingChecklist cityId={city.id} plan={plan} />
        </Card>
      </Section>
      <View style={styles.actions}>
        <Button
          variant="secondary"
          icon="create-outline"
          label={t('journey.openCity')}
          onPress={openCity}
        />
        <Button
          variant="ghost"
          icon="trash-outline"
          label={t('journey.clear')}
          onPress={clearJourney}
        />
      </View>
    </ScrollView>
  );
}

function JourneyCity({ cityId }: { cityId: string }) {
  const query = useCity(cityId);
  return (
    <QueryView
      query={query}
      loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={JOURNEY_SKELETON_HEIGHT} />}
      empty={<NoJourney />}
    >
      {(city) => <JourneyPlan city={city} />}
    </QueryView>
  );
}

/** My Journey tab: the plan the user added, its budget and how packing is going. */
export function JourneyScreen() {
  const cityId = useJourneyStore((state) => state.activeCityId);
  return (
    <Screen edges={['top', 'left', 'right']}>
      {cityId === null ? <NoJourney /> : <JourneyCity cityId={cityId} />}
    </Screen>
  );
}
