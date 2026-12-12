import { datasetSchema } from '@/data/schemas';

import type { DataRepository } from './DataRepository';
import type { City, Dataset, Experience, Route, Vibe } from '@/data/schemas';

export type LatencyRange = { min: number; max: number };

export type MockRepositoryOptions = {
  /** Raw catalogue; validated with `datasetSchema` on first read, like an API response. */
  dataset: unknown;
  /** Simulated network delay per call; `null` answers immediately. */
  latency?: LatencyRange | null;
  /** Injectable for deterministic tests. */
  random?: () => number;
};

type Catalogue = {
  dataset: Dataset;
  citiesById: Map<string, City>;
  routesById: Map<string, Route>;
  experiencesById: Map<string, Experience>;
};

function buildCatalogue(source: unknown): Catalogue {
  const dataset = datasetSchema.parse(source);
  return {
    dataset,
    citiesById: new Map(dataset.cities.map((city) => [city.id, city])),
    routesById: new Map(dataset.routes.map((route) => [route.id, route])),
    experiencesById: new Map(dataset.experiences.map((item) => [item.id, item])),
  };
}

/** In-memory repository over local mock data, with optional simulated latency. */
export class MockRepository implements DataRepository {
  private readonly source: unknown;
  private readonly latency: LatencyRange | null;
  private readonly random: () => number;
  private catalogue: Catalogue | null = null;

  constructor({ dataset, latency = null, random = Math.random }: MockRepositoryOptions) {
    this.source = dataset;
    this.latency = latency;
    this.random = random;
  }

  async getVibes(): Promise<Vibe[]> {
    return (await this.read()).dataset.vibes;
  }

  async getCities(): Promise<City[]> {
    return (await this.read()).dataset.cities;
  }

  async getCityById(id: string): Promise<City | null> {
    return (await this.read()).citiesById.get(id) ?? null;
  }

  async getRoutes(): Promise<Route[]> {
    return (await this.read()).dataset.routes;
  }

  async getRouteById(id: string): Promise<Route | null> {
    return (await this.read()).routesById.get(id) ?? null;
  }

  async getRoutesByCity(cityId: string): Promise<Route[]> {
    return (await this.read()).dataset.routes.filter((route) => route.cityId === cityId);
  }

  async getExperiences(): Promise<Experience[]> {
    return (await this.read()).dataset.experiences;
  }

  async getExperienceById(id: string): Promise<Experience | null> {
    return (await this.read()).experiencesById.get(id) ?? null;
  }

  async getExperiencesByCity(cityId: string): Promise<Experience[]> {
    return (await this.read()).dataset.experiences.filter((item) => item.cityId === cityId);
  }

  private async read(): Promise<Catalogue> {
    await this.simulateLatency();
    this.catalogue ??= buildCatalogue(this.source);
    return this.catalogue;
  }

  private simulateLatency(): Promise<void> {
    if (!this.latency) {
      return Promise.resolve();
    }
    const { min, max } = this.latency;
    const delay = min + Math.round(this.random() * (max - min));
    return new Promise((resolve) => setTimeout(resolve, delay));
  }
}
