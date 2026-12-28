/** Every in-app path, so screens never hand-build URLs. */
export const ROUTES = {
  onboarding: '/onboarding',
  discover: '/',
  explore: '/explore',
  saved: '/saved',
  journey: '/journey',
  profile: '/profile',
  signUp: '/sign-up',
  signIn: '/sign-in',
  forgotPassword: '/forgot-password',
  preferences: '/preferences',
  /** Step 2 of the search: budget and where to go. */
  trip: '/trip',
  city: (cityId: string) => `/city/${encodeURIComponent(cityId)}`,
  route: (routeId: string) => `/route/${encodeURIComponent(routeId)}`,
  experience: (experienceId: string) => `/experience/${encodeURIComponent(experienceId)}`,
  /** A region's cities, optionally within a per-person budget. */
  region: (area: string, budget?: number) =>
    budget === undefined
      ? `/region/${encodeURIComponent(area)}`
      : `/region/${encodeURIComponent(area)}?budget=${budget}`,
} as const;
