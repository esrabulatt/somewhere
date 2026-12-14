import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';
import { useSelectionStore } from '@/store';

import { recommendationService } from '../services/recommendation.service';

import type { RecommendationResult } from '../engine';
import type { UseQueryResult } from '@tanstack/react-query';

/** True once at least one vibe is picked; until then there is nothing to recommend. */
export function useHasVibeSelection(): boolean {
  return useSelectionStore((state) => state.selectedVibes.length > 0);
}

/**
 * Ranked cities for the current selection. The query only runs once a vibe is picked
 * (before that it stays pending with `fetchStatus: 'idle'`; check `useHasVibeSelection`).
 * Each distinct search is cached separately.
 */
export function useRecommendations(): UseQueryResult<RecommendationResult[]> {
  const selectedVibes = useSelectionStore((state) => state.selectedVibes);
  const preferences = useSelectionStore((state) => state.preferences);
  const filters = useSelectionStore((state) => state.filters);
  const input = useMemo(
    () => ({ selectedVibes, preferences, filters }),
    [selectedVibes, preferences, filters],
  );

  return useQuery({
    queryKey: queryKeys.recommendations.list(input),
    queryFn: () => recommendationService.getRecommendations(input),
    enabled: selectedVibes.length > 0,
  });
}
