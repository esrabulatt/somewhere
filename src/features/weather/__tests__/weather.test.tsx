import { screen, waitFor } from '@testing-library/react-native';

import { toIsoDate } from '@/shared/utils';
import { createQueryWrapper, renderWithProviders } from '@/test';

import { CityWeather } from '../CityWeather';
import { createWeatherService, weatherService } from '../weather.service';

const day = { date: toIsoDate(new Date()), min: 2, max: 9, sky: 'rain' } as const;

function renderCity() {
  const QueryWrapper = createQueryWrapper();
  return renderWithProviders(
    <QueryWrapper>
      <CityWeather cityId="kas" />
    </QueryWrapper>,
  );
}

beforeEach(() => jest.replaceProperty(weatherService, 'isAvailable', true));
afterEach(() => jest.restoreAllMocks());

describe('CityWeather', () => {
  it('reads each day out with its sky and temperatures, and credits the source', async () => {
    jest.spyOn(weatherService, 'getDays').mockResolvedValue([day]);
    await renderCity();
    expect(
      await screen.findByLabelText('Bugün: yağmurlu, en yüksek 9, en düşük 2 derece'),
    ).toBeOnTheScreen();
    expect(screen.getByRole('link', { name: /MET Norway/ })).toBeOnTheScreen();
  });

  it('shows nothing when there is no forecast', async () => {
    const getDays = jest.spyOn(weatherService, 'getDays').mockRejectedValue(new Error('offline'));
    await renderCity();
    await waitFor(() => expect(getDays).toHaveBeenCalled());
    expect(screen.queryByText('Hava durumu')).not.toBeOnTheScreen();
  });
});

describe('weatherService', () => {
  it('asks the backend and refuses an answer it does not know', async () => {
    const fetcher = jest
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(Response.json({ days: [day] }))
      .mockResolvedValueOnce(Response.json({ days: [{ ...day, sky: 'frogs' }] }));
    const service = createWeatherService('https://api.test');
    await expect(service.getDays('kas')).resolves.toEqual([day]);
    expect(fetcher.mock.calls[0]?.[0]).toBe('https://api.test/cities/kas/weather');
    await expect(service.getDays('kas')).rejects.toThrow();
  });
});
