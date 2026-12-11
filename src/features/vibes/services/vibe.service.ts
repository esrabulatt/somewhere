import { repository } from '@/data';

import type { Vibe } from '@/data';

export const vibeService = {
  getVibes: (): Promise<Vibe[]> => repository.getVibes(),
};
