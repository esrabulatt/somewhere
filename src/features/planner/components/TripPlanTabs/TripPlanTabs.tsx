import { useState } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Card, Chip, Section } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { Itinerary } from '../Itinerary';
import { PackingChecklist } from '../PackingChecklist';

import { makeStyles } from './TripPlanTabs.styles';

import type { TripPlan } from '@/features/planner';

const TABS = ['itinerary', 'packing'] as const;
type PlanTab = (typeof TABS)[number];

/** "Your plan": the two-day plan and the packing list, one tab at a time. */
export function TripPlanTabs({ cityId, plan }: { cityId: string; plan: TripPlan }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const [tab, setTab] = useState<PlanTab>('itinerary');
  return (
    <Section title={t('planner.section')}>
      <View
        style={styles.tabs}
        accessibilityRole="tablist"
        accessibilityLabel={t('planner.tabs.a11y')}
      >
        {TABS.map((item) => (
          <Chip
            key={item}
            label={t(`planner.tabs.${item}`)}
            icon={item === 'itinerary' ? 'trail-sign-outline' : 'bag-check-outline'}
            isSelected={item === tab}
            onPress={() => setTab(item)}
            testID={`plan-tab-${item}`}
          />
        ))}
      </View>
      {tab === 'itinerary' ? (
        <Itinerary cityId={cityId} plan={plan} />
      ) : (
        <Card>
          <PackingChecklist cityId={cityId} plan={plan} />
        </Card>
      )}
    </Section>
  );
}
