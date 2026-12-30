import { fetchJson, repository } from '@/data';
import { API_URL } from '@/shared/constants';
import { logger } from '@/shared/utils';

import { recommendationResultsSchema } from './result.schema';
import { rankCities } from '../engine';

import type { RecommendationInput, RecommendationResult } from '../engine';

/**
 * Match scores and reasons are the backend's job (guide §7), so the UI only reads what this
 * returns. Without a backend, or while it cannot be reached, the app ranks the catalogue it
 * has with the same engine.
 */
export function createRecommendationService(apiUrl: string | undefined) {
  return {
    getRecommendations: async (input: RecommendationInput): Promise<RecommendationResult[]> => {
      const rankHere = async () => rankCities(await repository.getCities(), input);
      if (apiUrl === undefined) {
        return rankHere();
      }
      const { selectedVibes, preferences = {}, filters = {} } = input;
      const body = { selectedVibes, preferences, filters };
      try {
        const answer = await fetchJson(`${apiUrl}/recommendations`, body);
        return recommendationResultsSchema.parse(answer);
      } catch (error) {
        logger.warn('Recommendations are worked out on the phone', error);
        return rankHere();
      }
    },
  };
}

export const recommendationService = createRecommendationService(API_URL);
