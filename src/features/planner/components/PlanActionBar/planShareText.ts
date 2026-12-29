import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';
import type { TFunction } from 'i18next';

type ShareTextInput = {
  city: City;
  plan: Pick<TripPlan, 'itinerary'>;
  t: TFunction;
  tc: (key: string) => string;
};

/** The plan as plain text for a message: each day by part of the day. */
export function planShareText({ city, plan, t, tc }: ShareTextInput): string {
  const lines = [t('planner.share.title', { city: city.name })];
  for (const day of plan.itinerary) {
    const title = day.titleKey === null ? t('planner.itinerary.freeDay') : tc(day.titleKey);
    lines.push('', t('planner.itinerary.day', { day: day.dayNumber, title }));
    for (const { part, stops } of day.parts) {
      if (stops.length > 0) {
        const names = stops.map((stop) =>
          stop.time === undefined ? stop.name : `${stop.time} ${stop.name}`,
        );
        lines.push(`• ${t(`planner.itinerary.parts.${part}`)}: ${names.join(', ')}`);
      }
    }
  }
  lines.push('', t('planner.share.footer'));
  return lines.join('\n');
}
