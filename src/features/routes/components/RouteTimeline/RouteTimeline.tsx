import { Fragment, useMemo } from 'react';

import { Pressable, useWindowDimensions, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { TravelTimes } from '@/features/travel';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { useFormatDuration } from '@/shared/hooks';
import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles, makeTimeStyles } from './RouteTimeline.styles';

import type { RouteStop } from '@/data';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

type StopProps = {
  stop: RouteStop;
  order: number;
  isLast: boolean;
  timeStyle: StyleProp<TextStyle>;
};

function TimelineStop({ stop, order, isLast, timeStyle }: StopProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const formatDuration = useFormatDuration();
  const { experienceId } = stop;
  const duration = formatDuration(stop.durationMinutes);
  const note = stop.noteKey === undefined ? undefined : tc(stop.noteKey);
  const label = [t('route.stopA11y', { order, name: stop.name }), stop.time, duration, note]
    .filter((part) => part !== undefined)
    .join(', ');

  return (
    <Pressable
      accessible
      accessibilityLabel={label}
      {...(experienceId !== undefined && {
        accessibilityRole: 'button',
        accessibilityHint: t('common.a11y.openDetailHint'),
        onPress: () => router.push(ROUTES.experience(experienceId)),
      })}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text variant="label" color="brand" style={timeStyle}>
        {stop.time ?? ''}
      </Text>
      <View style={styles.rail}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.body}>
        <View style={styles.title}>
          <Text variant="label">{stop.name}</Text>
          {experienceId !== undefined && (
            <Ionicons
              name="chevron-forward"
              size={theme.sizes.iconSm}
              color={theme.colors.textMuted}
            />
          )}
        </View>
        <Text variant="caption" color="secondary">
          {duration}
        </Text>
        {note !== undefined && (
          <Text variant="bodySmall" color="secondary">
            {note}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

type LegProps = { from: RouteStop; to: RouteStop; timeStyle: StyleProp<ViewStyle> };

/** The way to the next stop, beside the rail that joins the two. */
function TimelineLeg({ from, to, timeStyle }: LegProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.leg}>
      <View style={timeStyle} />
      <View style={styles.rail}>
        <View style={styles.line} />
      </View>
      <View style={styles.body}>
        <TravelTimes from={from} to={to} testID={`route-leg-${to.id}`} />
      </View>
    </View>
  );
}

/**
 * One day's stops as a vertical timeline: time, a dot on a rail, then the stop details, with
 * how long it takes to the next stop in between.
 */
export function RouteTimeline({ stops }: { stops: readonly RouteStop[] }) {
  const theme = useAppTheme();
  const { fontScale } = useWindowDimensions();
  const timeStyles = useMemo(() => makeTimeStyles(theme, fontScale), [theme, fontScale]);
  return (
    <View>
      {stops.map((stop, index) => {
        const next = stops[index + 1];
        return (
          <Fragment key={stop.id}>
            <TimelineStop
              stop={stop}
              order={index + 1}
              isLast={next === undefined}
              timeStyle={timeStyles.time}
            />
            {next !== undefined && (
              <TimelineLeg from={stop} to={next} timeStyle={timeStyles.column} />
            )}
          </Fragment>
        );
      })}
    </View>
  );
}
