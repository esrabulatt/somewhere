import { makeCity } from '@/test/cityFactory';

import { buildExplanation } from '../buildExplanation';
import { ENGINE_CONFIG } from '../config';
import { normalizeInput } from '../normalizeInput';

import type { RecommendationInput } from '../types';
import type { City } from '@/data/schemas';

function explain(city: City, input: RecommendationInput) {
  return buildExplanation(city, normalizeInput(input));
}

describe('buildExplanation: vibes', () => {
  const city = makeCity({ id: 'mixed', vibeScores: { sea: 92, food: 65, nightlife: 20 } });

  it('lists strong and good vibes as reasons and weak ones as caveats, in pick order', () => {
    const result = explain(city, { selectedVibes: ['food', 'sea', 'nightlife'] });
    expect(result.reasons).toEqual([
      { key: 'recommendations.why.goodVibe', params: { vibe: 'food', score: 65 } },
      { key: 'recommendations.why.strongVibe', params: { vibe: 'sea', score: 92 } },
    ]);
    expect(result.caveats).toEqual([
      { key: 'recommendations.caveat.weakVibe', params: { vibe: 'nightlife', score: 20 } },
    ]);
    expect(result.matchedVibes).toEqual(['food', 'sea']);
  });

  it('says "balanced" when no single vibe stands out', () => {
    const plain = makeCity({ id: 'plain', vibeScores: { sea: 50, food: 55 } });
    const result = explain(plain, { selectedVibes: ['sea', 'food'] });
    expect(result.reasons).toEqual([{ key: 'recommendations.why.balancedMix', params: {} }]);
    expect(result.matchedVibes).toEqual([]);
  });

  it('uses the configured thresholds', () => {
    const edges = makeCity({
      id: 'edges',
      vibeScores: { a: ENGINE_CONFIG.strongVibeScore, b: ENGINE_CONFIG.goodVibeScore },
    });
    expect(explain(edges, { selectedVibes: ['a', 'b'] }).reasons.map((r) => r.key)).toEqual([
      'recommendations.why.strongVibe',
      'recommendations.why.goodVibe',
    ]);
  });
});

describe('buildExplanation: preferences', () => {
  const city = makeCity({ id: 'kas', vibeScores: { sea: 92 } });

  it('turns met preferences into reasons and does not mention a matching transport', () => {
    const result = explain(city, {
      selectedVibes: ['sea'],
      preferences: {
        budget: 'medium',
        durationDays: 3,
        season: 'summer',
        travelers: 'solo',
        travelStyle: 'relaxed',
        transport: 'flight',
      },
    });
    expect(result.reasons.slice(1)).toEqual([
      { key: 'recommendations.why.budgetMatch', params: { budget: 'medium' } },
      { key: 'recommendations.why.durationMatch', params: { min: 3, max: 5 } },
      { key: 'recommendations.why.seasonMatch', params: { season: 'summer' } },
      { key: 'recommendations.why.travelersMatch', params: { travelers: 'solo' } },
      { key: 'recommendations.why.styleMatch', params: { style: 'relaxed' } },
    ]);
    expect(result.caveats).toEqual([]);
  });

  it('turns unmet preferences into caveats', () => {
    const result = explain(city, {
      selectedVibes: ['sea'],
      preferences: {
        budget: 'high',
        durationDays: 7,
        season: 'winter',
        travelers: 'family',
        travelStyle: 'active',
        transport: 'train',
      },
    });
    expect(result.caveats).toEqual([
      { key: 'recommendations.caveat.budgetMismatch', params: { budget: 'medium' } },
      { key: 'recommendations.caveat.durationMismatch', params: { min: 3, max: 5 } },
      { key: 'recommendations.caveat.seasonMismatch', params: { season: 'winter' } },
      { key: 'recommendations.caveat.travelersMismatch', params: { travelers: 'family' } },
      { key: 'recommendations.caveat.styleMismatch', params: { style: 'active' } },
      { key: 'recommendations.caveat.transportMismatch', params: { transport: 'train' } },
    ]);
  });
});
