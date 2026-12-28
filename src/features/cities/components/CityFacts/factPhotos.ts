import type { SEASONS } from '@/data/schemas';

type Season = (typeof SEASONS)[number];

const COMMONS = 'https://thumb.wikimedia.org/wikipedia/commons/thumb';

/** What each season feels like, from Wikimedia Commons; authors and licences are in the README. */
export const SEASON_PHOTOS: Record<Season, string> = {
  spring: `${COMMONS}/6/66/Almond_Blossom_%28Unsplash%29.jpg/960px-Almond_Blossom_%28Unsplash%29.jpg`,
  summer: `${COMMONS}/c/c2/Umbrellas_on_Carolina_Beach.jpg/960px-Umbrellas_on_Carolina_Beach.jpg`,
  autumn: `${COMMONS}/e/e0/Beilstein_-_Maad_-_Schmidbachtal_mit_altem_Feldweg_am_Nonnenwald_im_November.jpg/960px-Beilstein_-_Maad_-_Schmidbachtal_mit_altem_Feldweg_am_Nonnenwald_im_November.jpg`,
  winter: `${COMMONS}/c/cf/Blue%2C_White%2C_and_Evergreen.jpg/960px-Blue%2C_White%2C_and_Evergreen.jpg`,
};

/** A winding road, for how long to stay. */
export const STAY_PHOTO = `${COMMONS}/d/dd/Sheikh_mountain%2C_Somaliland.jpg/960px-Sheikh_mountain%2C_Somaliland.jpg`;
