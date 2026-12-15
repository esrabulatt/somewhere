import { MAX_TRAVELERS } from '@/store';

import { PLANNER_CONFIG } from './config';

import type { City, TravelPreferences, TravelerType } from '@/data';
import type { TripDraft, TripOptions, TripTransport } from '@/store';

export type TripCostBreakdown = {
  /** Return journey for everyone. */
  travel: number;
  /** Rooms for every night. */
  stay: number;
  /** Food and getting around for everyone, every day. */
  spending: number;
  total: number;
  perPerson: number;
  days: number;
  nights: number;
  rooms: number;
};

export type BudgetFit =
  | { kind: 'none' }
  | { kind: 'fits'; remaining: number; share: number }
  | { kind: 'over'; excess: number; share: number };

const TRAVELERS_BY_TYPE: Record<TravelerType, number> = {
  solo: 1,
  couple: 2,
  friends: 3,
  family: 4,
};
const DEFAULT_TRAVELERS = 2;

function round(amount: number): number {
  return Math.round(amount / PLANNER_CONFIG.roundTo) * PLANNER_CONFIG.roundTo;
}

/** The ways to get there the city offers, as the calculator groups them. */
export function availableTransports(city: City): TripTransport[] {
  const hasGround = city.transportModes.some((mode) => mode !== 'flight');
  const hasFlight = city.transportModes.includes('flight');
  return [...(hasGround ? (['ground'] as const) : []), ...(hasFlight ? (['flight'] as const) : [])];
}

/** Starting choices: from the user's preferences where given, otherwise typical ones. */
export function defaultTripOptions(city: City, preferences: TravelPreferences): TripOptions {
  const transports = availableTransports(city);
  const preferred: TripTransport | undefined =
    preferences.transport === undefined
      ? undefined
      : preferences.transport === 'flight'
        ? 'flight'
        : 'ground';
  const fallback: TripTransport =
    city.destinationArea !== 'domestic' && transports.includes('flight') ? 'flight' : 'ground';
  const transport =
    preferred !== undefined && transports.includes(preferred)
      ? preferred
      : transports.includes(fallback)
        ? fallback
        : (transports[0] ?? 'ground');
  return {
    travelers:
      preferences.travelers === undefined
        ? DEFAULT_TRAVELERS
        : TRAVELERS_BY_TYPE[preferences.travelers],
    stay: 'boutique',
    transport,
  };
}

/** The user's changes over the defaults, kept within what the city offers. */
export function resolveTripOptions(
  city: City,
  preferences: TravelPreferences,
  changes: TripDraft['options'],
): TripOptions {
  const defaults = defaultTripOptions(city, preferences);
  const transports = availableTransports(city);
  const transport = changes.transport ?? defaults.transport;
  return {
    travelers: Math.min(Math.max(changes.travelers ?? defaults.travelers, 1), MAX_TRAVELERS),
    stay: changes.stay ?? defaults.stay,
    transport: transports.includes(transport) ? transport : (transports[0] ?? transport),
  };
}

/** Typical price of one room for one night, from the city's stays or its daily cost. */
function nightlyRoomPrice(city: City, dailyPerPerson: number): number {
  const stays = city.stays ?? [];
  if (stays.length > 0) {
    return stays.reduce((sum, stay) => sum + stay.nightlyPrice.amount, 0) / stays.length;
  }
  return dailyPerPerson * (1 - PLANNER_CONFIG.spendingShare) * PLANNER_CONFIG.peoplePerRoom;
}

/** Whole-trip cost for the group, or null when the city has no price. */
export function calculateTripCost(
  city: City,
  options: TripOptions,
  days: number,
): TripCostBreakdown | null {
  if (city.tripCost === undefined) {
    return null;
  }
  const { travelPerPerson, dailyPerPerson } = city.tripCost;
  const { travelers } = options;
  const nights = Math.max(days - 1, 1);
  const rooms = Math.ceil(travelers / PLANNER_CONFIG.peoplePerRoom);
  const room = nightlyRoomPrice(city, dailyPerPerson) * PLANNER_CONFIG.stayFactor[options.stay];
  const travel = round(
    travelers * travelPerPerson * PLANNER_CONFIG.transportFactor[options.transport],
  );
  const stay = round(rooms * nights * room);
  const spending = round(travelers * days * dailyPerPerson * PLANNER_CONFIG.spendingShare);
  const total = travel + stay + spending;
  return {
    travel,
    stay,
    spending,
    total,
    perPerson: round(total / travelers),
    days,
    nights,
    rooms,
  };
}

/** How one person's share compares with the budget they typed (per person, whole trip). */
export function budgetFit(perPerson: number, budget: number | undefined): BudgetFit {
  if (budget === undefined) {
    return { kind: 'none' };
  }
  const share = perPerson / budget;
  return perPerson <= budget
    ? { kind: 'fits', remaining: budget - perPerson, share }
    : { kind: 'over', excess: perPerson - budget, share };
}
