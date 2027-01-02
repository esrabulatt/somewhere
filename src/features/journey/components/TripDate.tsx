import { useState } from 'react';

import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { Button, Card, Section, Text } from '@/shared/ui';
import { formatDate, haptics } from '@/shared/utils';
import { useJourneyStore } from '@/store';
import { useAppTheme, useThemedStyles } from '@/theme';

import { MonthCalendar } from './MonthCalendar';
import { useCountdownText } from '../hooks/useCountdownText';

import { makeStyles } from './TripDate.styles';

type TripDateProps = { cityId: string; startDate: string | null; length: number };

/** When the trip starts and how long there is to go; the day is kept with the plan. */
export function TripDate({ cityId, startDate, length }: TripDateProps) {
  const { t, i18n } = useTranslation();
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const setStartDate = useJourneyStore((state) => state.setStartDate);
  const countdown = useCountdownText(startDate, length);
  const [isPicking, setIsPicking] = useState(false);
  const pick = (date: string) => {
    haptics.light();
    setStartDate(cityId, date);
    setIsPicking(false);
  };
  return (
    <Section title={t('tripDate.title')}>
      <Card>
        <View style={styles.root}>
          {startDate !== null && (
            <View style={styles.summary} testID="trip-countdown">
              <Ionicons name="airplane" size={sizes.iconLg} color={colors.accent} />
              <View style={styles.summaryText}>
                <Text variant="h2" accessibilityRole="text">
                  {countdown}
                </Text>
                <Text variant="bodySmall" color="secondary">
                  {t('tripDate.starts', {
                    date: formatDate(startDate, i18n.language, {
                      day: 'numeric',
                      month: 'long',
                      weekday: 'long',
                    }),
                  })}
                </Text>
              </View>
            </View>
          )}
          {isPicking && <MonthCalendar value={startDate} onChange={pick} />}
          <View style={styles.actions}>
            <Button
              variant="secondary"
              icon={isPicking ? 'close' : 'calendar-outline'}
              label={t(
                isPicking
                  ? 'common.actions.close'
                  : startDate === null
                    ? 'tripDate.pick'
                    : 'tripDate.change',
              )}
              onPress={() => setIsPicking(!isPicking)}
              testID="trip-date-pick"
            />
            {startDate !== null && !isPicking && (
              <Button
                variant="ghost"
                label={t('tripDate.remove')}
                onPress={() => setStartDate(cityId, null)}
                testID="trip-date-remove"
              />
            )}
          </View>
        </View>
      </Card>
    </Section>
  );
}
