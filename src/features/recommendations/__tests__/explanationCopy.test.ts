import { i18next } from '@/lib';

import type { Explanation } from '@/features/recommendations';

/** One sample of every explanation the engine can emit; the type keeps this list complete. */
const SAMPLES: Record<Explanation['key'], Explanation> = {
  'recommendations.why.strongVibe': {
    key: 'recommendations.why.strongVibe',
    params: { vibe: 'Deniz', score: 92 },
  },
  'recommendations.why.goodVibe': {
    key: 'recommendations.why.goodVibe',
    params: { vibe: 'Deniz', score: 65 },
  },
  'recommendations.why.balancedMix': { key: 'recommendations.why.balancedMix', params: {} },
  'recommendations.why.closestMatch': { key: 'recommendations.why.closestMatch', params: {} },
  'recommendations.caveat.outsideAreas': {
    key: 'recommendations.caveat.outsideAreas',
    params: {},
  },
  'recommendations.caveat.overBudget': {
    key: 'recommendations.caveat.overBudget',
    params: { estimate: 23500, days: 3 },
  },
  'recommendations.why.withinBudget': {
    key: 'recommendations.why.withinBudget',
    params: { estimate: 16500, days: 3 },
  },
  'recommendations.why.seasonMatch': {
    key: 'recommendations.why.seasonMatch',
    params: { season: 'summer' },
  },
  'recommendations.why.durationMatch': {
    key: 'recommendations.why.durationMatch',
    params: { min: 3, max: 5 },
  },
  'recommendations.why.travelersMatch': {
    key: 'recommendations.why.travelersMatch',
    params: { travelers: 'solo' },
  },
  'recommendations.why.styleMatch': {
    key: 'recommendations.why.styleMatch',
    params: { style: 'relaxed' },
  },
  'recommendations.caveat.weakVibe': {
    key: 'recommendations.caveat.weakVibe',
    params: { vibe: 'Gece', score: 20 },
  },
  'recommendations.caveat.seasonMismatch': {
    key: 'recommendations.caveat.seasonMismatch',
    params: { season: 'winter' },
  },
  'recommendations.caveat.durationMismatch': {
    key: 'recommendations.caveat.durationMismatch',
    params: { min: 3, max: 5 },
  },
  'recommendations.caveat.travelersMismatch': {
    key: 'recommendations.caveat.travelersMismatch',
    params: { travelers: 'family' },
  },
  'recommendations.caveat.styleMismatch': {
    key: 'recommendations.caveat.styleMismatch',
    params: { style: 'active' },
  },
  'recommendations.caveat.transportMismatch': {
    key: 'recommendations.caveat.transportMismatch',
    params: { transport: 'train' },
  },
};

describe.each(['tr', 'en'])('explanation copy (%s)', (language) => {
  it.each(Object.values(SAMPLES))('translates $key with every placeholder filled', (sample) => {
    const text = i18next.t(sample.key, { ...sample.params, lng: language });
    expect(text).not.toBe(sample.key);
    expect(text).not.toContain('{{');
    for (const value of Object.values(sample.params)) {
      expect(text).toContain(String(value));
    }
  });
});
