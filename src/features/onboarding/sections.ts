/** The intro messages, in reading order, between the cover and the closing call to action. */
export const LANDING_SECTIONS = ['feel', 'match', 'journey'] as const;

export type LandingSectionId = (typeof LANDING_SECTIONS)[number];
