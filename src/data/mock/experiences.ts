import { EXPERIENCE_PHOTOS } from './experiencePhotos';
import { at, BLURHASH, wikimediaImageUrl } from './helpers';

import type { Palette } from './helpers';
import type { Coordinates, ExperienceInput, PriceLevel } from '@/data/schemas';

type ExperienceDraft = {
  minutes: number;
  price: PriceLevel;
  at: Coordinates;
  palette: Palette;
  tips?: number;
};

const DEFAULT_TIP_COUNT = 2;

function experience(
  id: string,
  cityId: string,
  vibeIds: string[],
  draft: ExperienceDraft,
): ExperienceInput {
  const photo = EXPERIENCE_PHOTOS[id];
  if (photo === undefined) {
    throw new Error(`No photo for the experience "${id}"`);
  }
  const tipCount = draft.tips ?? DEFAULT_TIP_COUNT;
  return {
    id,
    cityId,
    vibeIds,
    titleKey: `experiences.${id}.title`,
    descriptionKey: `experiences.${id}.description`,
    tipsKeys: Array.from({ length: tipCount }, (_, i) => `experiences.${id}.tips.${i + 1}`),
    imageUrl: wikimediaImageUrl(photo),
    blurhash: BLURHASH[draft.palette],
    durationMinutes: draft.minutes,
    priceLevel: draft.price,
    coordinates: draft.at,
  };
}

export const experiences: ExperienceInput[] = [
  // Kaş
  experience('kas-kekova-kayak', 'kas', ['sea', 'nature', 'photography', 'adventure'], {
    minutes: 300,
    price: 2,
    at: at(36.195, 29.844),
    palette: 'turquoise',
  }),
  experience('kas-kaputas', 'kas', ['sea', 'photography'], {
    minutes: 180,
    price: 0,
    at: at(36.229, 29.4497),
    palette: 'turquoise',
  }),
  experience('kas-diving', 'kas', ['sea', 'nature', 'adventure'], {
    minutes: 240,
    price: 3,
    at: at(36.199, 29.64),
    palette: 'sea',
  }),
  experience('kas-old-town-evening', 'kas', ['local-life', 'food', 'romantic'], {
    minutes: 120,
    price: 1,
    at: at(36.2005, 29.639),
    palette: 'sunset',
  }),
  // Bozcaada
  experience('bozcaada-vineyards', 'bozcaada', ['food', 'romantic'], {
    minutes: 180,
    price: 2,
    at: at(39.818, 26.056),
    palette: 'olive',
  }),
  experience('bozcaada-ayazma', 'bozcaada', ['sea'], {
    minutes: 240,
    price: 0,
    at: at(39.8121, 26.0097),
    palette: 'turquoise',
  }),
  experience('bozcaada-sunset-polente', 'bozcaada', ['romantic', 'photography'], {
    minutes: 90,
    price: 0,
    at: at(39.8365, 25.9636),
    palette: 'sunset',
  }),
  experience(
    'bozcaada-castle-streets',
    'bozcaada',
    ['culture', 'local-life', 'photography', 'city-discovery'],
    {
      minutes: 120,
      price: 1,
      at: at(39.835, 26.071),
      palette: 'stone',
    },
  ),
  // Ayvalık
  experience(
    'ayvalik-cunda-streets',
    'ayvalik',
    ['culture', 'local-life', 'photography', 'city-discovery'],
    {
      minutes: 150,
      price: 0,
      at: at(39.3329, 26.6588),
      palette: 'stone',
    },
  ),
  experience('ayvalik-seytan-sofrasi', 'ayvalik', ['romantic', 'photography'], {
    minutes: 90,
    price: 0,
    at: at(39.2891, 26.6432),
    palette: 'sunset',
  }),
  experience('ayvalik-olive-oil', 'ayvalik', ['food', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(39.315, 26.695),
    palette: 'olive',
  }),
  experience('ayvalik-sarimsakli', 'ayvalik', ['sea'], {
    minutes: 180,
    price: 0,
    at: at(39.265, 26.67),
    palette: 'sea',
  }),
  // Mardin
  experience('mardin-old-town', 'mardin', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    price: 0,
    at: at(37.3125, 40.733),
    palette: 'stone',
  }),
  experience('mardin-deyrulzafaran', 'mardin', ['culture'], {
    minutes: 120,
    price: 1,
    at: at(37.2994, 40.7928),
    palette: 'stone',
  }),
  experience('mardin-bazaar', 'mardin', ['shopping', 'local-life', 'food', 'city-discovery'], {
    minutes: 150,
    price: 1,
    at: at(37.313, 40.736),
    palette: 'market',
  }),
  experience('mardin-kitchen', 'mardin', ['food'], {
    minutes: 120,
    price: 2,
    at: at(37.3118, 40.7345),
    palette: 'market',
  }),
  // Safranbolu
  experience('safranbolu-mansions', 'safranbolu', ['culture', 'photography', 'city-discovery'], {
    minutes: 120,
    price: 1,
    at: at(41.2425, 32.693),
    palette: 'valley',
  }),
  experience('safranbolu-crystal-terrace', 'safranbolu', ['nature', 'photography', 'adventure'], {
    minutes: 90,
    price: 1,
    at: at(41.266, 32.7),
    palette: 'forest',
  }),
  experience('safranbolu-bazaar', 'safranbolu', ['shopping', 'food'], {
    minutes: 120,
    price: 1,
    at: at(41.2415, 32.6915),
    palette: 'market',
  }),
  experience('safranbolu-cinci-hamam', 'safranbolu', ['wellness', 'culture'], {
    minutes: 90,
    price: 2,
    at: at(41.2412, 32.6905),
    palette: 'stone',
  }),
  // İstanbul
  experience('istanbul-kadikoy-market', 'istanbul', ['food', 'local-life', 'city-discovery'], {
    minutes: 180,
    price: 1,
    at: at(40.9905, 29.0255),
    palette: 'market',
  }),
  experience('istanbul-ferry', 'istanbul', ['sea', 'photography', 'romantic', 'city-discovery'], {
    minutes: 30,
    price: 0,
    at: at(41.0, 28.99),
    palette: 'sea',
  }),
  experience('istanbul-beyoglu-night', 'istanbul', ['nightlife'], {
    minutes: 240,
    price: 2,
    at: at(41.033, 28.976),
    palette: 'night',
  }),
  experience('istanbul-hamam', 'istanbul', ['wellness', 'culture'], {
    minutes: 90,
    price: 3,
    at: at(41.027, 28.979),
    palette: 'stone',
  }),
  experience('istanbul-galata', 'istanbul', ['culture', 'photography', 'city-discovery'], {
    minutes: 90,
    price: 2,
    at: at(41.0256, 28.9744),
    palette: 'city',
  }),
  // Bodrum
  experience('bodrum-castle', 'bodrum', ['culture'], {
    minutes: 150,
    price: 2,
    at: at(37.032, 27.429),
    palette: 'stone',
  }),
  experience('bodrum-bar-street', 'bodrum', ['nightlife'], {
    minutes: 180,
    price: 3,
    at: at(37.033, 27.433),
    palette: 'night',
  }),
  experience('bodrum-boat-trip', 'bodrum', ['sea', 'wellness'], {
    minutes: 420,
    price: 2,
    at: at(37.03, 27.43),
    palette: 'sea',
  }),
  experience('bodrum-gumusluk-sunset', 'bodrum', ['romantic', 'food'], {
    minutes: 180,
    price: 3,
    at: at(37.056, 27.231),
    palette: 'sunset',
  }),
  // Ayder
  experience('ayder-plateau-walk', 'ayder', ['nature', 'photography', 'adventure'], {
    minutes: 240,
    price: 0,
    at: at(40.9724, 41.1173),
    palette: 'forest',
  }),
  experience('ayder-hot-spring', 'ayder', ['wellness'], {
    minutes: 90,
    price: 1,
    at: at(40.953, 41.102),
    palette: 'turquoise',
  }),
  experience('ayder-kackar-trek', 'ayder', ['nature', 'adventure'], {
    minutes: 360,
    price: 0,
    at: at(40.92, 41.15),
    palette: 'forest',
  }),
  experience('ayder-muhlama', 'ayder', ['food', 'local-life'], {
    minutes: 90,
    price: 1,
    at: at(40.9535, 41.104),
    palette: 'market',
  }),
  // Kapadokya
  experience('kapadokya-balloon', 'kapadokya', ['romantic', 'photography', 'adventure'], {
    minutes: 180,
    price: 3,
    at: at(38.651, 34.853),
    palette: 'sunset',
  }),
  experience('kapadokya-goreme-museum', 'kapadokya', ['culture'], {
    minutes: 150,
    price: 2,
    at: at(38.64, 34.845),
    palette: 'valley',
  }),
  experience('kapadokya-valley-hike', 'kapadokya', ['nature', 'photography', 'adventure'], {
    minutes: 180,
    price: 0,
    at: at(38.655, 34.867),
    palette: 'valley',
  }),
  experience('kapadokya-pottery', 'kapadokya', ['shopping', 'local-life'], {
    minutes: 150,
    price: 1,
    at: at(38.715, 34.847),
    palette: 'stone',
  }),
  experience('kapadokya-underground-city', 'kapadokya', ['culture'], {
    minutes: 120,
    price: 2,
    at: at(38.374, 34.735),
    palette: 'stone',
  }),
  // Fethiye
  experience('fethiye-oludeniz-paragliding', 'fethiye', ['nature', 'photography', 'adventure'], {
    minutes: 90,
    price: 3,
    at: at(36.534, 29.188),
    palette: 'turquoise',
  }),
  experience('fethiye-butterfly-valley', 'fethiye', ['sea', 'nature', 'adventure'], {
    minutes: 360,
    price: 1,
    at: at(36.4974, 29.1271),
    palette: 'sea',
  }),
  experience('fethiye-lycian-way', 'fethiye', ['nature', 'adventure'], {
    minutes: 300,
    price: 0,
    at: at(36.4819, 29.1187),
    palette: 'forest',
  }),
  experience('fethiye-fish-market', 'fethiye', ['food', 'local-life'], {
    minutes: 120,
    price: 2,
    at: at(36.623, 29.11),
    palette: 'market',
  }),
  // Gökçeada
  experience('gokceada-zeytinli', 'gokceada', ['culture', 'local-life'], {
    minutes: 120,
    price: 0,
    at: at(40.174, 25.864),
    palette: 'stone',
  }),
  experience('gokceada-aydincik', 'gokceada', ['sea', 'wellness'], {
    minutes: 300,
    price: 0,
    at: at(40.13, 25.96),
    palette: 'turquoise',
  }),
  experience('gokceada-kalekoy', 'gokceada', ['culture', 'photography'], {
    minutes: 120,
    price: 0,
    at: at(40.232, 25.905),
    palette: 'sunset',
  }),
  experience('gokceada-organic-breakfast', 'gokceada', ['food', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(40.19, 25.84),
    palette: 'olive',
  }),
  // İzmir
  experience('izmir-kemeralti', 'izmir', ['shopping', 'local-life', 'food', 'city-discovery'], {
    minutes: 180,
    price: 1,
    at: at(38.419, 27.132),
    palette: 'market',
  }),
  experience('izmir-kordon-sunset', 'izmir', ['romantic', 'photography'], {
    minutes: 120,
    price: 0,
    at: at(38.433, 27.14),
    palette: 'sunset',
  }),
  experience('izmir-alsancak-night', 'izmir', ['nightlife'], {
    minutes: 180,
    price: 2,
    at: at(38.437, 27.145),
    palette: 'night',
  }),
  experience('izmir-urla-wine', 'izmir', ['food'], {
    minutes: 240,
    price: 2,
    at: at(38.33, 26.77),
    palette: 'olive',
  }),
  // Kotor
  experience('kotor-old-town', 'kotor', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    price: 0,
    at: at(42.4247, 18.7712),
    palette: 'stone',
  }),
  experience('kotor-fortress-climb', 'kotor', ['nature', 'photography', 'adventure'], {
    minutes: 150,
    price: 1,
    at: at(42.426, 18.774),
    palette: 'valley',
  }),
  experience('kotor-bay-boat', 'kotor', ['sea', 'romantic'], {
    minutes: 300,
    price: 2,
    at: at(42.425, 18.768),
    palette: 'sea',
  }),
  experience('kotor-perast', 'kotor', ['culture', 'romantic'], {
    minutes: 240,
    price: 1,
    at: at(42.486, 18.699),
    palette: 'stone',
  }),
  // Saraybosna
  experience(
    'sarajevo-bascarsija',
    'sarajevo',
    ['culture', 'local-life', 'shopping', 'city-discovery'],
    {
      minutes: 150,
      price: 0,
      at: at(43.8597, 18.4313),
      palette: 'stone',
    },
  ),
  experience('sarajevo-coffee', 'sarajevo', ['food', 'local-life', 'city-discovery'], {
    minutes: 60,
    price: 1,
    at: at(43.859, 18.43),
    palette: 'market',
  }),
  experience('sarajevo-yellow-fortress', 'sarajevo', ['photography', 'romantic'], {
    minutes: 90,
    price: 0,
    at: at(43.8617, 18.4384),
    palette: 'sunset',
  }),
  experience('sarajevo-tunnel', 'sarajevo', ['culture'], {
    minutes: 120,
    price: 1,
    at: at(43.8197, 18.3383),
    palette: 'stone',
  }),
  // Lizbon
  experience(
    'lisbon-alfama',
    'lisbon',
    ['culture', 'photography', 'local-life', 'city-discovery'],
    {
      minutes: 180,
      price: 0,
      at: at(38.7114, -9.13),
      palette: 'stone',
    },
  ),
  experience('lisbon-tram-28', 'lisbon', ['photography', 'local-life', 'city-discovery'], {
    minutes: 60,
    price: 1,
    at: at(38.7139, -9.1334),
    palette: 'city',
  }),
  experience('lisbon-belem', 'lisbon', ['culture', 'food', 'city-discovery'], {
    minutes: 180,
    price: 1,
    at: at(38.697, -9.2063),
    palette: 'sunset',
  }),
  experience('lisbon-fado', 'lisbon', ['nightlife', 'romantic'], {
    minutes: 150,
    price: 2,
    at: at(38.7117, -9.129),
    palette: 'night',
  }),
  // Tiflis
  experience('tbilisi-old-town', 'tbilisi', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    price: 0,
    at: at(41.69, 44.807),
    palette: 'stone',
  }),
  experience('tbilisi-sulphur-baths', 'tbilisi', ['wellness', 'romantic'], {
    minutes: 90,
    price: 2,
    at: at(41.688, 44.811),
    palette: 'valley',
  }),
  experience('tbilisi-supra', 'tbilisi', ['food', 'local-life'], {
    minutes: 150,
    price: 1,
    at: at(41.6941, 44.8015),
    palette: 'market',
  }),
  experience('tbilisi-narikala', 'tbilisi', ['photography', 'nature', 'adventure'], {
    minutes: 120,
    price: 1,
    at: at(41.688, 44.8086),
    palette: 'valley',
  }),
];
