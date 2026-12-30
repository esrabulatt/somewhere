import { experience } from './experienceBuilder';
import { at } from './helpers';

import type { ExperienceInput } from '@/data/schemas';

/** Things to do in the cities of `moreCities`. */
export const moreExperiences: ExperienceInput[] = [
  // Porto
  experience('porto-ribeira', 'porto', ['romantic', 'photography', 'city-discovery'], {
    minutes: 120,
    at: at(41.1406, -8.613),
    palette: 'sunset',
  }),
  experience('porto-port-cellars', 'porto', ['food', 'culture', 'local-life'], {
    minutes: 120,
    at: at(41.1372, -8.614),
    palette: 'market',
  }),
  experience('porto-lello', 'porto', ['culture', 'photography', 'shopping'], {
    minutes: 60,
    at: at(41.1469, -8.6147),
    palette: 'stone',
  }),
  experience('porto-foz', 'porto', ['sea', 'wellness', 'local-life'], {
    minutes: 180,
    at: at(41.1469, -8.678),
    palette: 'sea',
  }),
  // Floransa
  experience('florence-uffizi', 'florence', ['culture', 'city-discovery'], {
    minutes: 180,
    at: at(43.7683, 11.2553),
    palette: 'stone',
  }),
  experience('florence-mercato', 'florence', ['food', 'local-life', 'shopping'], {
    minutes: 90,
    at: at(43.7767, 11.2533),
    palette: 'market',
  }),
  experience('florence-piazzale-sunset', 'florence', ['romantic', 'photography'], {
    minutes: 90,
    at: at(43.7628, 11.2651),
    palette: 'sunset',
  }),
  experience('florence-boboli', 'florence', ['nature', 'culture', 'wellness'], {
    minutes: 150,
    at: at(43.7625, 11.2483),
    palette: 'forest',
  }),
  // Sevilla
  experience('seville-alcazar', 'seville', ['culture', 'photography', 'romantic'], {
    minutes: 150,
    at: at(37.3831, -5.9903),
    palette: 'stone',
  }),
  experience('seville-cathedral', 'seville', ['culture', 'city-discovery'], {
    minutes: 120,
    at: at(37.3859, -5.9931),
    palette: 'stone',
  }),
  experience('seville-triana-flamenco', 'seville', ['nightlife', 'culture', 'local-life'], {
    minutes: 150,
    at: at(37.3855, -6.0035),
    palette: 'night',
  }),
  experience('seville-setas', 'seville', ['photography', 'city-discovery'], {
    minutes: 75,
    at: at(37.3933, -5.9919),
    palette: 'city',
  }),
  // Nice
  experience('nice-promenade-beach', 'nice', ['sea', 'wellness', 'photography'], {
    minutes: 180,
    at: at(43.6945, 7.262),
    palette: 'sea',
  }),
  experience('nice-cours-saleya', 'nice', ['food', 'local-life', 'shopping'], {
    minutes: 90,
    at: at(43.6955, 7.2745),
    palette: 'market',
  }),
  experience('nice-eze', 'nice', ['romantic', 'photography', 'nature'], {
    minutes: 180,
    at: at(43.7286, 7.3617),
    palette: 'valley',
  }),
  experience('nice-villefranche', 'nice', ['sea', 'romantic', 'local-life'], {
    minutes: 180,
    at: at(43.705, 7.3125),
    palette: 'turquoise',
  }),
  // Atina
  experience('athens-acropolis', 'athens', ['culture', 'photography', 'city-discovery'], {
    minutes: 150,
    at: at(37.9715, 23.7266),
    palette: 'stone',
  }),
  experience('athens-anafiotika', 'athens', ['romantic', 'photography', 'local-life'], {
    minutes: 90,
    at: at(37.9722, 23.7278),
    palette: 'sea',
  }),
  experience('athens-sounion', 'athens', ['romantic', 'sea', 'culture'], {
    minutes: 240,
    at: at(37.652, 24.026),
    palette: 'sunset',
  }),
  experience('athens-psyri-night', 'athens', ['nightlife', 'food', 'local-life'], {
    minutes: 180,
    at: at(37.9778, 23.725),
    palette: 'night',
  }),
  // Mostar
  experience('mostar-old-bridge', 'mostar', ['culture', 'photography', 'romantic'], {
    minutes: 120,
    at: at(43.3373, 17.815),
    palette: 'turquoise',
  }),
  experience('mostar-blagaj', 'mostar', ['culture', 'nature', 'photography'], {
    minutes: 120,
    at: at(43.2568, 17.903),
    palette: 'forest',
  }),
  experience('mostar-kravica', 'mostar', ['nature', 'adventure', 'wellness'], {
    minutes: 210,
    at: at(43.1541, 17.6037),
    palette: 'forest',
  }),
  experience('mostar-pocitelj', 'mostar', ['culture', 'photography', 'romantic'], {
    minutes: 120,
    at: at(43.1333, 17.7333),
    palette: 'stone',
  }),
  // Edinburgh
  experience('edinburgh-castle', 'edinburgh', ['culture', 'photography', 'city-discovery'], {
    minutes: 150,
    at: at(55.9486, -3.2008),
    palette: 'stone',
  }),
  experience('edinburgh-arthurs-seat', 'edinburgh', ['nature', 'adventure', 'photography'], {
    minutes: 150,
    at: at(55.9442, -3.1619),
    palette: 'valley',
  }),
  experience('edinburgh-dean-village', 'edinburgh', ['romantic', 'photography', 'local-life'], {
    minutes: 90,
    at: at(55.952, -3.218),
    palette: 'forest',
  }),
  experience('edinburgh-grassmarket', 'edinburgh', ['nightlife', 'food', 'local-life'], {
    minutes: 150,
    at: at(55.9475, -3.1961),
    palette: 'night',
  }),
  // Osaka
  experience('osaka-dotonbori', 'osaka', ['nightlife', 'food', 'photography'], {
    minutes: 180,
    at: at(34.6687, 135.5013),
    palette: 'night',
  }),
  experience('osaka-shinsekai', 'osaka', ['food', 'local-life', 'nightlife'], {
    minutes: 150,
    at: at(34.6523, 135.506),
    palette: 'night',
  }),
  experience('osaka-kaiyukan', 'osaka', ['nature', 'city-discovery'], {
    minutes: 180,
    at: at(34.6545, 135.4289),
    palette: 'sea',
  }),
  experience('osaka-umeda-sky', 'osaka', ['romantic', 'photography', 'city-discovery'], {
    minutes: 90,
    at: at(34.7053, 135.4897),
    palette: 'city',
  }),
  // Chiang Mai
  experience('chiang-mai-old-city', 'chiang-mai', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    at: at(18.7869, 98.9864),
    palette: 'stone',
  }),
  experience('chiang-mai-doi-inthanon', 'chiang-mai', ['nature', 'adventure', 'photography'], {
    minutes: 480,
    at: at(18.5875, 98.4867),
    palette: 'valley',
  }),
  experience(
    'chiang-mai-night-bazaar',
    'chiang-mai',
    ['shopping', 'food', 'nightlife', 'local-life'],
    { minutes: 150, at: at(18.7859, 99.0007), palette: 'night' },
  ),
  experience('chiang-mai-cooking', 'chiang-mai', ['food', 'local-life', 'culture'], {
    minutes: 270,
    at: at(18.7915, 98.9885),
    palette: 'market',
  }),
  // Luksor
  experience('luxor-karnak', 'luxor', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    at: at(25.7183, 32.6583),
    palette: 'stone',
  }),
  experience('luxor-valley-of-the-kings', 'luxor', ['culture', 'adventure', 'photography'], {
    minutes: 180,
    at: at(25.7408, 32.6022),
    palette: 'valley',
  }),
  experience('luxor-hatshepsut', 'luxor', ['culture', 'photography'], {
    minutes: 105,
    at: at(25.7383, 32.6066),
    palette: 'sunset',
  }),
  experience('luxor-felucca', 'luxor', ['romantic', 'wellness', 'photography'], {
    minutes: 120,
    at: at(25.7005, 32.6385),
    palette: 'sunset',
  }),
  // San Francisco
  experience('san-francisco-lands-end', 'san-francisco', ['nature', 'photography', 'romantic'], {
    minutes: 150,
    at: at(37.7849, -122.5055),
    palette: 'sea',
  }),
  experience('san-francisco-alcatraz', 'san-francisco', ['culture', 'city-discovery'], {
    minutes: 180,
    at: at(37.8267, -122.4228),
    palette: 'stone',
  }),
  experience('san-francisco-mission', 'san-francisco', ['food', 'local-life', 'culture'], {
    minutes: 180,
    at: at(37.7519, -122.4124),
    palette: 'market',
  }),
  experience('san-francisco-cable-car', 'san-francisco', ['city-discovery', 'photography'], {
    minutes: 90,
    at: at(37.8022, -122.419),
    palette: 'city',
  }),
  // Batum
  experience('batumi-boulevard', 'batumi', ['sea', 'wellness', 'city-discovery'], {
    minutes: 150,
    at: at(41.6525, 41.634),
    palette: 'sea',
  }),
  experience('batumi-botanical-garden', 'batumi', ['nature', 'romantic', 'photography'], {
    minutes: 180,
    at: at(41.6927, 41.7198),
    palette: 'forest',
  }),
  experience('batumi-mtirala', 'batumi', ['nature', 'adventure'], {
    minutes: 300,
    at: at(41.6975, 41.8895),
    palette: 'forest',
  }),
  experience('batumi-old-town', 'batumi', ['nightlife', 'food', 'local-life'], {
    minutes: 180,
    at: at(41.6496, 41.641),
    palette: 'night',
  }),
];
