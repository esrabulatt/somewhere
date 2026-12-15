import { useEffect, useState } from 'react';

import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { ActionBar, Button, IconButton } from '@/shared/ui';
import { formatMoney, haptics, openInMaps, shareText } from '@/shared/utils';
import { useJourneyStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { planShareText } from './planShareText';

import { makeStyles } from './PlanActionBar.styles';

import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';

const COPIED_NOTICE_MS = 2000;

/** Pinned under the city page: add the plan to My Journey, see the city on a map, share it. */
export function PlanActionBar({ city, plan }: { city: City; plan: TripPlan }) {
  const { t, i18n } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const startJourney = useJourneyStore((state) => state.startJourney);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) {
      return undefined;
    }
    const timer = setTimeout(() => setIsCopied(false), COPIED_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const addToJourney = () => {
    if (plan.isActive) {
      router.navigate(ROUTES.journey);
      return;
    }
    haptics.light();
    startJourney(city.id, plan.route?.id);
  };

  const share = async () => {
    const money = (amount: number) => formatMoney(amount, i18n.language);
    const message = planShareText({ city, plan, t, tc, money });
    const outcome = await shareText(t('planner.share.title', { city: city.name }), message);
    setIsCopied(outcome === 'copied');
  };

  return (
    <ActionBar testID="plan-action-bar">
      <IconButton
        icon="map-outline"
        accessibilityLabel={t('planner.actions.map')}
        accessibilityHint={t('planner.actions.mapA11y', { name: city.name })}
        onPress={() => void openInMaps(city.coordinates, city.name)}
        isFilled
        testID="plan-open-map"
      />
      <IconButton
        icon={isCopied ? 'checkmark' : 'share-outline'}
        accessibilityLabel={isCopied ? t('planner.actions.copied') : t('planner.actions.share')}
        accessibilityHint={t('planner.actions.shareA11y')}
        onPress={() => void share()}
        isFilled
        testID="plan-share"
      />
      <View style={styles.primary}>
        <Button
          variant={plan.isActive ? 'secondary' : 'primary'}
          icon={plan.isActive ? 'checkmark-circle' : 'add-circle-outline'}
          label={plan.isActive ? t('planner.actions.added') : t('planner.actions.add')}
          {...(plan.isActive && { accessibilityHint: t('planner.actions.addedHint') })}
          onPress={addToJourney}
          isFullWidth
          testID="plan-add-journey"
        />
      </View>
    </ActionBar>
  );
}
