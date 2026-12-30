import AsyncStorage from '@react-native-async-storage/async-storage';
import { z } from 'zod';

import { citySchema, experienceSchema, routeSchema, vibeSchema } from '@/data/schemas';
import { STORAGE_KEYS } from '@/shared/constants';
import { logger } from '@/shared/utils';

import { fetchJson } from './fetchJson';

import type { DataRepository } from './DataRepository';
import type { City, Experience, Route, Vibe } from '@/data/schemas';

export type HttpRepositoryOptions = {
  baseUrl: string;
  /** Answers when the backend cannot and has not answered the same question before. */
  fallback: DataRepository;
};

/**
 * Reads the catalogue from somewhere-backend; every answer is checked before it is used and
 * then kept on the phone. While the backend cannot be reached, the last answer is used, so
 * whatever was opened once opens without a connection too.
 */
export class HttpRepository implements DataRepository {
  private readonly baseUrl: string;
  private readonly fallback: DataRepository;

  constructor({ baseUrl, fallback }: HttpRepositoryOptions) {
    this.baseUrl = baseUrl;
    this.fallback = fallback;
  }

  getVibes(): Promise<Vibe[]> {
    return this.read(z.array(vibeSchema), ['vibes'], () => this.fallback.getVibes());
  }

  getCities(): Promise<City[]> {
    return this.read(z.array(citySchema), ['cities'], () => this.fallback.getCities());
  }

  getCityById(id: string): Promise<City | null> {
    return this.read(citySchema.nullable(), ['cities', id], () => this.fallback.getCityById(id));
  }

  getRoutes(): Promise<Route[]> {
    return this.read(z.array(routeSchema), ['routes'], () => this.fallback.getRoutes());
  }

  getRouteById(id: string): Promise<Route | null> {
    return this.read(routeSchema.nullable(), ['routes', id], () => this.fallback.getRouteById(id));
  }

  getRoutesByCity(cityId: string): Promise<Route[]> {
    return this.read(z.array(routeSchema), ['cities', cityId, 'routes'], () =>
      this.fallback.getRoutesByCity(cityId),
    );
  }

  getExperiences(): Promise<Experience[]> {
    return this.read(z.array(experienceSchema), ['experiences'], () =>
      this.fallback.getExperiences(),
    );
  }

  getExperienceById(id: string): Promise<Experience | null> {
    return this.read(experienceSchema.nullable(), ['experiences', id], () =>
      this.fallback.getExperienceById(id),
    );
  }

  getExperiencesByCity(cityId: string): Promise<Experience[]> {
    return this.read(z.array(experienceSchema), ['cities', cityId, 'experiences'], () =>
      this.fallback.getExperiencesByCity(cityId),
    );
  }

  private async read<T>(
    schema: z.ZodType<T>,
    segments: string[],
    readFallback: () => Promise<T>,
  ): Promise<T> {
    const path = segments.map(encodeURIComponent).join('/');
    const storageKey = `${STORAGE_KEYS.catalogue}/${path}`;
    try {
      const data = schema.parse(await fetchJson(`${this.baseUrl}/${path}`));
      // Not awaited: a slow or full storage must not hold up the screen.
      AsyncStorage.setItem(storageKey, JSON.stringify(data)).catch((error: unknown) =>
        logger.warn(`Could not keep ${path} on the phone`, error),
      );
      return data;
    } catch (error) {
      logger.warn(`Reading ${path} from the phone`, error);
      return (await this.readSaved(schema, storageKey)) ?? readFallback();
    }
  }

  /** The last answer, or `undefined` when there is none this version of the app can read. */
  private async readSaved<T>(schema: z.ZodType<T>, storageKey: string): Promise<T | undefined> {
    try {
      const saved = await AsyncStorage.getItem(storageKey);
      return saved === null ? undefined : schema.parse(JSON.parse(saved));
    } catch {
      return undefined;
    }
  }
}
