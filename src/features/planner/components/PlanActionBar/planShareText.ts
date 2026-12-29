import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';
import type { TFunction } from 'i18next';

type ShareTextInput = {
  city: City;
  plan: Pick<TripPlan, 'cost' | 'options' | 'itinerary'>;
  t: TFunction;
  tc: (key: string) => string;
  money: (amount: number) => string;
};

/** The plan as plain text for a message: budget, then each day by part of the day. */
export function planShareText({ city, plan, t, tc, money }: ShareTextInput): string {
  const { cost, options, itinerary } = plan;
  const lines = [t('planner.share.title', { city: city.name })];
  if (cost !== null) {
    lines.push(
      t('planner.share.budget', {
        total: money(cost.total),
        people: options.travelers,
        perPerson: money(cost.perPerson),
      }),
    );
  }
  lines.push(
    t('planner.share.options', {
      stay: t(`planner.stay.${options.stay}`),
      transport: t(`planner.transport.${options.transport}`),
    }),
  );
  for (const day of itinerary) {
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
