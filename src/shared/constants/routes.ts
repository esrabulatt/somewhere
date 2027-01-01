/** Every in-app path, so screens never hand-build URLs. */
export const ROUTES = {
  onboarding: '/onboarding',
  discover: '/',
  explore: '/explore',
  saved: '/saved',
  journey: '/journey',
  profile: '/profile',
  preferences: '/preferences',
  /** Finds a city by name. */
  search: '/search',
  /** A city picked for the user. */
  surprise: '/surprise',
  /** The journey as a picture to share. */
  sharePlan: '/share-plan',
  /** Step 2 of the search: where to go. */
  trip: '/trip',
  city: (cityId: string) => `/city/${encodeURIComponent(cityId)}`,
  route: (routeId: string) => `/route/${encodeURIComponent(routeId)}`,
  experience: (experienceId: string) => `/experience/${encodeURIComponent(experienceId)}`,
  /** A region's cities. */
  region: (area: string) => `/region/${encodeURIComponent(area)}`,
} as const;
