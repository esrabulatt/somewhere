import type { City, Experience, Route, Vibe } from '@/data/schemas';

/**
 * The only way the app reads catalogue data. `null` means "no such record" (the screen
 * shows a not-found state); a rejected promise means the read itself failed.
 * Swapping the mock for a real API means providing another implementation of this.
 */
export interface DataRepository {
  getVibes(): Promise<Vibe[]>;
  getCities(): Promise<City[]>;
  getCityById(id: string): Promise<City | null>;
  getRoutes(): Promise<Route[]>;
  getRouteById(id: string): Promise<Route | null>;
  getRoutesByCity(cityId: string): Promise<Route[]>;
  getExperiences(): Promise<Experience[]>;
  getExperienceById(id: string): Promise<Experience | null>;
  getExperiencesByCity(cityId: string): Promise<Experience[]>;
}
