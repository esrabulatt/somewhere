import AsyncStorage from '@react-native-async-storage/async-storage';

import { HttpRepository, MockRepository } from '@/data';
import { validCity, validDataset, validExperience, validRoute, validVibe } from '@/test';

const BASE = 'https://api.example.com';

const ANSWERS: Record<string, unknown> = {
  '/vibes': [validVibe],
  '/cities': [validCity],
  '/cities/kas': validCity,
  '/cities/kas/routes': [validRoute],
  '/cities/kas/experiences': [validExperience],
  '/routes': [validRoute],
  '/routes/kas-coast': validRoute,
  '/experiences': [validExperience],
  '/experiences/kas-kaputas': validExperience,
};

const answer = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });

const repository = new HttpRepository({
  baseUrl: BASE,
  fallback: new MockRepository({ dataset: validDataset() }),
});
let fetchMock: jest.SpyInstance;

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  fetchMock = jest.spyOn(globalThis, 'fetch');
  fetchMock.mockImplementation((url: string) => {
    const body = ANSWERS[url.slice(BASE.length)];
    return Promise.resolve(
      body === undefined ? answer(404, { code: 'not-found' }) : answer(200, body),
    );
  });
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('HttpRepository', () => {
  it('reads every collection and record from its address', async () => {
    await expect(repository.getVibes()).resolves.toEqual([validVibe]);
    await expect(repository.getCities()).resolves.toEqual([validCity]);
    await expect(repository.getCityById('kas')).resolves.toEqual(validCity);
    await expect(repository.getRoutes()).resolves.toEqual([validRoute]);
    await expect(repository.getRouteById('kas-coast')).resolves.toEqual(validRoute);
    await expect(repository.getRoutesByCity('kas')).resolves.toEqual([validRoute]);
    await expect(repository.getExperiences()).resolves.toEqual([validExperience]);
    await expect(repository.getExperienceById('kas-kaputas')).resolves.toEqual(validExperience);
    await expect(repository.getExperiencesByCity('kas')).resolves.toEqual([validExperience]);
  });

  it('returns null for unknown records and keeps odd ids inside the path', async () => {
    await expect(repository.getCityById('atlantis')).resolves.toBeNull();
    await expect(repository.getRouteById('../cities')).resolves.toBeNull();
    expect(fetchMock).toHaveBeenLastCalledWith(`${BASE}/routes/..%2Fcities`, expect.anything());
  });

  it('uses its last answer when the backend fails, refuses or answers in another shape', async () => {
    const renamed = { ...validCity, name: 'Yeni Kaş' };
    fetchMock.mockResolvedValueOnce(answer(200, [renamed]));
    await repository.getCities();

    fetchMock.mockRejectedValueOnce(new TypeError('offline'));
    await expect(repository.getCities()).resolves.toEqual([renamed]);
    fetchMock.mockResolvedValueOnce(answer(500, { code: 'internal-error' }));
    await expect(repository.getCities()).resolves.toEqual([renamed]);
    fetchMock.mockResolvedValueOnce(answer(200, [{ id: 'kas' }]));
    await expect(repository.getCities()).resolves.toEqual([renamed]);
  });

  it('uses the shipped catalogue for what it never read before', async () => {
    fetchMock.mockRejectedValue(new TypeError('offline'));
    await AsyncStorage.setItem('somewhere.catalogue.v1/vibes', '{broken');
    await expect(repository.getVibes()).resolves.toEqual([validVibe]);
    await expect(repository.getCities()).resolves.toEqual([validCity]);
    await expect(repository.getCityById('kas')).resolves.toEqual(validCity);
    await expect(repository.getRoutes()).resolves.toEqual([validRoute]);
    await expect(repository.getRouteById('kas-coast')).resolves.toEqual(validRoute);
    await expect(repository.getRoutesByCity('kas')).resolves.toEqual([validRoute]);
    await expect(repository.getExperiences()).resolves.toEqual([validExperience]);
    await expect(repository.getExperienceById('nope')).resolves.toBeNull();
    await expect(repository.getExperiencesByCity('kas')).resolves.toEqual([validExperience]);
  });

  it('stops waiting when no answer comes', async () => {
    jest.useFakeTimers();
    fetchMock.mockImplementationOnce(
      (_url, { signal }: { signal: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener('abort', () => reject(new Error('aborted')));
        }),
    );
    const attempt = expect(repository.getVibes()).resolves.toEqual([validVibe]);
    await jest.advanceTimersByTimeAsync(6_000);
    await attempt;
  });
});
