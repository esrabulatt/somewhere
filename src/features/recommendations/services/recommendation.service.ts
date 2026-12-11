import { repository } from '@/data';

import { rankCities } from '../engine';

import type { RecommendationInput, RecommendationResult } from '../engine';

/**
 * Stand-in for the backend's `POST /recommendations` (guide §7). Per the guide, match
 * scores and reasons are the backend's job, so the UI only reads what this returns; once
 * the API exists, only this function changes.
 */
export const recommendationService = {
  getRecommendations: async (input: RecommendationInput): Promise<RecommendationResult[]> => {
    const cities = await repository.getCities();
    return rankCities(cities, input);
  },
};
