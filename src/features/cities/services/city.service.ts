import { repository } from '@/data';

import type { City } from '@/data';

export const cityService = {
  getCities: (): Promise<City[]> => repository.getCities(),
  getCityById: (cityId: string): Promise<City | null> => repository.getCityById(cityId),
};
