import { datasetSchema, MockRepository } from '@/data';
import { validCity, validDataset, validExperience, validRoute, validVibe } from '@/test';

function createRepository() {
  return new MockRepository({ dataset: validDataset() });
}

describe('MockRepository', () => {
  it('lists vibes, cities, routes and experiences', async () => {
    const repository = createRepository();
    await expect(repository.getVibes()).resolves.toEqual([validVibe]);
    await expect(repository.getCities()).resolves.toEqual([validCity]);
    await expect(repository.getRoutes()).resolves.toEqual([validRoute]);
    await expect(repository.getExperiences()).resolves.toEqual([validExperience]);
  });

  it('finds records by id and returns null for unknown ids', async () => {
    const repository = createRepository();
    await expect(repository.getCityById('kas')).resolves.toEqual(validCity);
    await expect(repository.getCityById('atlantis')).resolves.toBeNull();
    await expect(repository.getRouteById('kas-coast')).resolves.toEqual(validRoute);
    await expect(repository.getRouteById('nope')).resolves.toBeNull();
    await expect(repository.getExperienceById('kas-kaputas')).resolves.toEqual(validExperience);
    await expect(repository.getExperienceById('nope')).resolves.toBeNull();
  });

  it('filters routes and experiences by city', async () => {
    const repository = createRepository();
    await expect(repository.getRoutesByCity('kas')).resolves.toEqual([validRoute]);
    await expect(repository.getRoutesByCity('bodrum')).resolves.toEqual([]);
    await expect(repository.getExperiencesByCity('kas')).resolves.toEqual([validExperience]);
    await expect(repository.getExperiencesByCity('bodrum')).resolves.toEqual([]);
  });

  it('validates the dataset once and rejects every call when it is invalid', async () => {
    const parse = jest.spyOn(datasetSchema, 'parse');
    const repository = createRepository();
    await repository.getVibes();
    await repository.getCities();
    expect(parse).toHaveBeenCalledTimes(1);
    parse.mockRestore();

    const broken = new MockRepository({ dataset: { ...validDataset(), cities: [{ id: 'x' }] } });
    await expect(broken.getCities()).rejects.toThrow();
    await expect(broken.getVibes()).rejects.toThrow();
  });

  it('waits for the simulated latency before answering', async () => {
    jest.useFakeTimers();
    try {
      const repository = new MockRepository({
        dataset: validDataset(),
        latency: { min: 300, max: 700 },
        random: () => 0.5,
      });
      const onResolved = jest.fn();
      const pending = repository.getVibes().then(onResolved);

      await jest.advanceTimersByTimeAsync(499);
      expect(onResolved).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(1);
      await pending;
      expect(onResolved).toHaveBeenCalledWith([validVibe]);
    } finally {
      jest.useRealTimers();
    }
  });
});
