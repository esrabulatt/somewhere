import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { experienceService } from '../services/experience.service';

import type { Experience } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

export function useCityExperiences(cityId: string): UseQueryResult<Experience[]> {
  return useQuery({
    queryKey: queryKeys.experiences.byCity(cityId),
    queryFn: () => experienceService.getExperiencesByCity(cityId),
  });
}
