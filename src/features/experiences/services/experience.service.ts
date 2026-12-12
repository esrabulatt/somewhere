import { repository } from '@/data';

import type { Experience } from '@/data';

export const experienceService = {
  getExperiences: (): Promise<Experience[]> => repository.getExperiences(),
  getExperienceById: (experienceId: string): Promise<Experience | null> =>
    repository.getExperienceById(experienceId),
  getExperiencesByCity: (cityId: string): Promise<Experience[]> =>
    repository.getExperiencesByCity(cityId),
};
