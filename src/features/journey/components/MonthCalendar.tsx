import { useState } from 'react';

import { Pressable, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { IconButton, Text } from '@/shared/ui';
import { formatDate, toIsoDate } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { addMonths, monthGrid, monthOf } from '../engine';

import { makeStyles } from './TripDate.styles';

/** A Monday, to name the weekdays from. */
const WEEKDAYS = monthGrid({ year: 2027, month: 1 })[0]?.flatMap((date) => date ?? []) ?? [];

type MonthCalendarProps = {
  value: string | null;
  onChange: (isoDate: string) => void;
};

/** One month of days to pick from; days gone by cannot be picked. */
export function MonthCalendar({ value, onChange }: MonthCalendarProps) {
  const { t, i18n } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const today = toIsoDate(new Date());
  const [month, setMonth] = useState(() =>
    monthOf(value !== null && value > today ? value : today),
  );
  const weeks = monthGrid(month);
  const firstDay = weeks[0]?.find((date) => date !== null) ?? today;
  return (
    <View testID="trip-calendar">
      <View style={styles.monthBar}>
        <IconButton
          icon="chevron-back"
          accessibilityLabel={t('tripDate.previousMonth')}
          isDisabled={firstDay <= today}
          onPress={() => setMonth(addMonths(month, -1))}
        />
        <Text variant="label" accessibilityLiveRegion="polite">
          {formatDate(firstDay, i18n.language, { month: 'long', year: 'numeric' })}
        </Text>
        <IconButton
          icon="chevron-forward"
          accessibilityLabel={t('tripDate.nextMonth')}
          onPress={() => setMonth(addMonths(month, 1))}
        />
      </View>
      <View style={styles.week} accessibilityElementsHidden importantForAccessibility="no">
        {WEEKDAYS.map((date) => (
          <View key={date} style={styles.cell}>
            <Text variant="caption" color="muted">
              {formatDate(date, i18n.language, { weekday: 'short' })}
            </Text>
          </View>
        ))}
      </View>
      {weeks.map((week, row) => (
        <View key={row} style={styles.week}>
          {week.map((date, column) => {
            if (date === null) {
              return <View key={column} style={styles.cell} />;
            }
            const isPast = date < today;
            const isSelected = date === value;
            return (
              <Pressable
                key={column}
                accessibilityRole="button"
                accessibilityLabel={formatDate(date, i18n.language, {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
                accessibilityState={{ disabled: isPast, selected: isSelected }}
                disabled={isPast}
                onPress={() => onChange(date)}
                style={[styles.cell, isSelected && styles.selected]}
                testID={`trip-day-${date}`}
              >
                <Text
                  variant="bodySmall"
                  color={isSelected ? 'onPrimary' : isPast ? 'muted' : 'primary'}
                >
                  {Number(date.slice(-2))}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
