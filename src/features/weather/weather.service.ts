import { z } from 'zod';

import { fetchJson } from '@/data';
import { API_URL } from '@/shared/constants';

const skySchema = z.enum(['clear', 'partly-cloudy', 'cloudy', 'fog', 'rain', 'snow', 'thunder']);

const weatherSchema = z.object({
  days: z.array(z.object({ date: z.iso.date(), min: z.number(), max: z.number(), sky: skySchema })),
});

export type Sky = z.infer<typeof skySchema>;
export type WeatherDay = z.infer<typeof weatherSchema>['days'][number];

/** The forecast lives on the backend only, so there is none to fall back to without it. */
export function createWeatherService(apiUrl: string | undefined) {
  return {
    isAvailable: apiUrl !== undefined,
    getDays: async (cityId: string): Promise<WeatherDay[]> => {
      const answer = await fetchJson(`${apiUrl}/cities/${encodeURIComponent(cityId)}/weather`);
      return answer === null ? [] : weatherSchema.parse(answer).days;
    },
  };
}

export const weatherService = createWeatherService(API_URL);
