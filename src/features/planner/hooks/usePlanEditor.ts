import { useJourneyStore } from '@/store';

import { moveStop } from '../engine';

import type { PlannedDay, PlannedStop } from '../engine';

/** What the user can do with the stops of one day. */
export type DayEditor = {
  /** Places that can still be added. */
  addable: readonly PlannedStop[];
  /** Adds the stop at the end of the day. */
  onAdd: (stop: PlannedStop) => void;
  /** One place earlier (-1) or later (1). */
  onMove: (stop: PlannedStop, step: -1 | 1) => void;
  onRemove: (stop: PlannedStop) => void;
};

/** Makes the editor of each day of a city's plan; every change is saved at once. */
export function usePlanEditor(
  cityId: string,
  routeId: string | undefined,
  addable: readonly PlannedStop[],
): (day: PlannedDay) => DayEditor {
  const setDayOrder = useJourneyStore((state) => state.setDayOrder);
  const toggleStop = useJourneyStore((state) => state.toggleStop);
  return (day) => {
    const setOrder = (order: readonly string[]) => {
      if (routeId !== undefined) {
        setDayOrder(cityId, routeId, day.dayNumber, order);
      }
    };
    return {
      addable,
      onAdd: ({ key }) => setOrder([...day.order, key]),
      onMove: ({ key }, step) => setOrder(moveStop(day, key, step)),
      onRemove: ({ key, isAdded }) => {
        if (isAdded) {
          setOrder(day.order.filter((item) => item !== key));
        } else if (routeId !== undefined) {
          toggleStop(cityId, routeId, key);
        }
      },
    };
  };
}
