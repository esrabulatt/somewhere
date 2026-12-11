import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib';

import { experienceService } from '../services/experience.service';

import type { Experience } from '@/data';
import type { UseQueryResult } from '@tanstack/react-query';

/** `data` is `null` when no experience has this id (show a not-found state). */
export function useExperience(experienceId: string): UseQueryResult<Experience | null> {
  return useQuery({
    queryKey: queryKeys.experiences.detail(experienceId),
    queryFn: () => experienceService.getExperienceById(experienceId),
  });
}
