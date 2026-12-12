/** Every in-app path, so screens never hand-build URLs. */
export const ROUTES = {
  onboarding: '/onboarding',
  discover: '/',
  explore: '/explore',
  saved: '/saved',
  journey: '/journey',
  profile: '/profile',
  preferences: '/preferences',
  city: (cityId: string) => `/city/${encodeURIComponent(cityId)}`,
  route: (routeId: string) => `/route/${encodeURIComponent(routeId)}`,
  experience: (experienceId: string) => `/experience/${encodeURIComponent(experienceId)}`,
} as const;
