import { makeCity } from '@/test/cityFactory';

import { ENGINE_CONFIG } from '../config';
import { normalizeInput } from '../normalizeInput';
import { scoreCity } from '../scoreCity';

import type { RecommendationInput } from '../types';
import type { City } from '@/data/schemas';

function score(city: City, input: RecommendationInput) {
  return scoreCity(city, normalizeInput(input));
}

const seaside = makeCity({ id: 'seaside', vibeScores: { sea: 90, nightlife: 50, food: 30 } });

describe('scoreCity: vibes only', () => {
  it('uses the full score of a single vibe', () => {
    expect(score(seaside, { selectedVibes: ['sea'] })).toEqual({
      matchScore: 90,
      vibeScore: 90,
      preferenceScore: null,
      primaryVibeScore: 90,
    });
  });

  it('weights two vibes 60/40 by pick order', () => {
    expect(score(seaside, { selectedVibes: ['sea', 'nightlife'] })?.matchScore).toBe(74);
    expect(score(seaside, { selectedVibes: ['nightlife', 'sea'] })?.matchScore).toBe(66);
  });

  it('weights three vibes 50/30/20 by pick order', () => {
    // 90*0.5 + 50*0.3 + 30*0.2 = 66
    expect(score(seaside, { selectedVibes: ['sea', 'nightlife', 'food'] })?.matchScore).toBe(66);
  });

  it('treats a vibe the city has no score for as zero', () => {
    // 90*0.6 + 0*0.4 = 54
    expect(score(seaside, { selectedVibes: ['sea', 'unknown'] })?.vibeScore).toBe(54);
  });

  it('eliminates cities below the vibe threshold but keeps the threshold itself', () => {
    const edge = makeCity({ id: 'edge', vibeScores: { sea: ENGINE_CONFIG.minVibeScore } });
    expect(score(edge, { selectedVibes: ['sea'] })?.matchScore).toBe(ENGINE_CONFIG.minVibeScore);
    expect(score(seaside, { selectedVibes: ['food'] })).toBeNull();
  });

  it('returns null when no vibe is selected', () => {
    expect(score(seaside, { selectedVibes: [] })).toBeNull();
  });
});

describe('scoreCity: with preferences', () => {
  const city = makeCity({ id: 'kas', vibeScores: { sea: 92 } });

  it('blends 70% vibes and 30% average preference fit', () => {
    const result = score(city, {
      selectedVibes: ['sea'],
      preferences: {
        budget: 'medium', // 100
        durationDays: 4, // 100, within 3-5
        season: 'summer', // 100
        travelers: 'couple', // 30, not offered
        travelStyle: 'relaxed', // 100
        transport: 'flight', // 100
        departureCity: 'İstanbul', // ignored by the local engine
      },
    });
    // preferences: 530 / 6 = 88.33; total = 92*0.7 + 88.33*0.3 = 90.9
    expect(result).toEqual({
      matchScore: 91,
      vibeScore: 92,
      preferenceScore: 88,
      primaryVibeScore: 92,
    });
  });

  it.each([
    ['medium', 100],
    ['high', 50],
    ['low', 50],
  ] as const)('scores a %s budget against a medium city as %i', (budget, expected) => {
    expect(score(city, { selectedVibes: ['sea'], preferences: { budget } })?.preferenceScore).toBe(
      expected,
    );
  });

  it('scores a budget two levels away as zero', () => {
    const luxury = makeCity({ id: 'lux', vibeScores: { sea: 92 }, budgetLevel: 'high' });
    expect(
      score(luxury, { selectedVibes: ['sea'], preferences: { budget: 'low' } })?.preferenceScore,
    ).toBe(0);
  });

  it('scores list preferences the city does not offer at 30', () => {
    const result = score(city, {
      selectedVibes: ['sea'],
      preferences: { durationDays: 10, season: 'winter', travelStyle: 'active', transport: 'bus' },
    });
    expect(result?.preferenceScore).toBe(ENGINE_CONFIG.listMissScore);
  });

  it('skips duration when the city has no recommended stay', () => {
    const { recommendedDays: _unknown, ...rest } = city;
    const result = score(rest, { selectedVibes: ['sea'], preferences: { durationDays: 4 } });
    expect(result?.preferenceScore).toBeNull();
    expect(result?.matchScore).toBe(92);
  });
});
