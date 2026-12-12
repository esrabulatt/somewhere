import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { experienceService } from '../services/experience.service';

import type { Experience } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** Every experience in the catalogue, e.g. to resolve the saved ones. */
export function useExperiences(): UseQueryResult<Experience[]> {
  return useQuery({
    queryKey: queryKeys.experiences.list(),
    queryFn: experienceService.getExperiences,
  });
}
