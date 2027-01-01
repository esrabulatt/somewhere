const SITE = 'https://enesakmehmet.github.io/gezi-rotam-gizlilik';

/** Pages about the app on the web. The stores ask for the privacy policy inside the app too. */
export const LINKS = {
  privacy: `${SITE}/`,
  photoCredits: `${SITE}/fotograflar.html`,
  /** The source of the forecast, whose licence asks for credit. */
  weather: 'https://www.met.no/en',
} as const;
