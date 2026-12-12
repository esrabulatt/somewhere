import { queryKeys } from '@/lib';

describe('queryKeys', () => {
  it('nests detail and per-city keys under their collection', () => {
    expect(queryKeys.cities.list()).toEqual(['cities', 'list']);
    expect(queryKeys.cities.detail('kas').slice(0, 1)).toEqual(queryKeys.cities.all);
    expect(queryKeys.routes.list()).toEqual(['routes', 'list']);
    expect(queryKeys.experiences.list()).toEqual(['experiences', 'list']);
    expect(queryKeys.routes.detail('r1')).toEqual(['routes', 'detail', 'r1']);
    expect(queryKeys.routes.byCity('kas')).toEqual(['routes', 'byCity', 'kas']);
    expect(queryKeys.experiences.detail('e1')).toEqual(['experiences', 'detail', 'e1']);
    expect(queryKeys.experiences.byCity('kas')).toEqual(['experiences', 'byCity', 'kas']);
    expect(queryKeys.vibes.all).toEqual(['vibes']);
  });
});
