import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Card, Section, Text } from '@/shared/ui';
import { MAX_TRAVELERS, STAY_TYPES, TRIP_TRANSPORTS, useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { BudgetSummary } from '../BudgetSummary';
import { OptionPicker } from './OptionPicker';

import { makeStyles } from './TripCalculator.styles';

import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';

const TRAVELER_COUNTS = Array.from({ length: MAX_TRAVELERS }, (_, index) => index + 1);

/** Live trip cost: changing people, stay or transport reprices the trip at once. */
export function TripCalculator({ city, plan }: { city: City; plan: TripPlan }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const setOption = useJourneyStore((state) => state.setOption);
  const { options, cost } = plan;
  return (
    <Section title={t('planner.calculator.title')}>
      <View style={styles.pickers}>
        <OptionPicker
          label={t('planner.calculator.travelers')}
          options={TRAVELER_COUNTS.map((count) => ({ value: count, label: String(count) }))}
          selected={options.travelers}
          onSelect={(count) => setOption(city.id, 'travelers', count)}
          testID="plan-travelers"
        />
        <OptionPicker
          label={t('planner.calculator.stay')}
          options={STAY_TYPES.map((stay) => ({ value: stay, label: t(`planner.stay.${stay}`) }))}
          selected={options.stay}
          onSelect={(stay) => setOption(city.id, 'stay', stay)}
          testID="plan-stay"
        />
        <OptionPicker
          label={t('planner.calculator.transport')}
          options={TRIP_TRANSPORTS.map((transport) => ({
            value: transport,
            label: t(`planner.transport.${transport}`),
            isDisabled: !plan.transports.includes(transport),
          }))}
          selected={options.transport}
          onSelect={(transport) => setOption(city.id, 'transport', transport)}
          testID="plan-transport"
        />
      </View>
      <Card>
        {cost === null ? (
          <Text variant="bodySmall" color="secondary">
            {t('planner.budget.unknown')}
          </Text>
        ) : (
          <BudgetSummary cost={cost} fit={plan.fit} isDetailed />
        )}
      </Card>
      <Text variant="caption" color="muted">
        {t('planner.calculator.note')}
      </Text>
    </Section>
  );
}
