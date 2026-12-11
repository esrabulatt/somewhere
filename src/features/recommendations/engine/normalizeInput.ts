import { ENGINE_CONFIG } from './config';

import type { RecommendationInput } from './types';
import type { TravelPreferences, VibeId } from '@/data/schemas';

export type NormalizedInput = {
  selectedVibes: VibeId[];
  preferences: TravelPreferences;
};

/** Drops repeated vibes (keeping the first pick) and anything beyond the supported count. */
export function normalizeInput(input: RecommendationInput): NormalizedInput {
  const maxVibes = ENGINE_CONFIG.vibeOrderWeights.length;
  return {
    selectedVibes: [...new Set(input.selectedVibes)].slice(0, maxVibes),
    preferences: input.preferences ?? {},
  };
}
