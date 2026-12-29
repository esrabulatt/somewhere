import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { roadMinutes } from '@/data';
import { useFormatDuration } from '@/shared/hooks';
import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { travelLeg } from '../engine';

import { makeStyles } from './TravelTimes.styles';

import type { TravelLeg, TravelPlace } from '../engine';
import type { IconName } from '@/shared/types';

const ICONS = {
  walk: 'walk-outline',
  bike: 'bicycle-outline',
  car: 'car-outline',
  boat: 'boat-outline',
  rail: 'train-outline',
  'cable-car': 'trending-up-outline',
} as const satisfies Record<string, IconName>;

type NamedPlace = TravelPlace & { name: string };

type TravelTimesProps = { from: NamedPlace; to: NamedPlace; testID?: string };

type Way = { icon: IconName; label: string; spoken: string };

/**
 * From where to where, and how long it takes on foot, by bike and by car; or the boat, train or
 * cable car it takes.
 */
export function TravelTimes({ from, to, testID }: TravelTimesProps) {
  const { t } = useTranslation();
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  function waysOf(leg: TravelLeg): Way[] {
    if (leg.kind === 'transit') {
      const label = t(`travelTimes.${leg.by}`);
      return [{ icon: ICONS[leg.by], label, spoken: label }];
    }
    return leg.times.map(({ mode, minutes }) => {
      const duration = formatDuration(minutes);
      return {
        icon: ICONS[mode],
        label: duration,
        spoken: t(`travelTimes.${mode}`, { duration }),
      };
    });
  }

  const ways = waysOf(travelLeg(from, to, roadMinutes(from.coordinates, to.coordinates)));
  return (
    <View
      style={styles.root}
      accessible
      accessibilityLabel={t('travelTimes.betweenA11y', {
        from: from.name,
        to: to.name,
        ways: ways.map((way) => way.spoken).join(', '),
      })}
      {...(testID !== undefined && { testID })}
    >
      <Text variant="caption" color="secondary">
        {t('travelTimes.between', { from: from.name, to: to.name })}
      </Text>
      <View style={styles.ways}>
        {ways.map((way) => (
          <View key={way.icon} style={styles.way}>
            <Ionicons name={way.icon} size={sizes.iconSm} color={colors.primary} />
            <Text variant="caption">{way.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
