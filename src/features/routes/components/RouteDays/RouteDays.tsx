import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { useFormatDuration } from '@/shared/hooks';
import { ListRow, Section, Text } from '@/shared/ui';

import type { Route, RouteStop } from '@/data';

function StopRow({ stop }: { stop: RouteStop }) {
  const tc = useContentTranslation();
  const router = useRouter();
  const formatDuration = useFormatDuration();
  const { experienceId } = stop;
  const details = [stop.time, formatDuration(stop.durationMinutes)]
    .filter((part) => part !== undefined)
    .join(' · ');
  const subtitle = stop.noteKey === undefined ? details : `${details}\n${tc(stop.noteKey)}`;
  return (
    <ListRow
      icon={experienceId === undefined ? 'location-outline' : 'star-outline'}
      title={stop.name}
      subtitle={subtitle}
      {...(experienceId !== undefined && {
        onPress: () => router.push(ROUTES.experience(experienceId)),
      })}
    />
  );
}

/** The route's days in order, each with its stops; stops tied to an experience open it. */
export function RouteDays({ route }: { route: Route }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  return route.days.map((day) => (
    <Section key={day.dayNumber} title={t('route.day', { day: day.dayNumber })}>
      <Text variant="body" color="secondary">
        {tc(day.titleKey)}
      </Text>
      {day.stops.map((stop) => (
        <StopRow key={stop.id} stop={stop} />
      ))}
    </Section>
  ));
}
