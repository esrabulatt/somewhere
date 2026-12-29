import { experience } from './experienceBuilder';
import { at } from './helpers';

import type { ExperienceInput } from '@/data/schemas';

/** Things to do in the cities of `worldCities`. */
export const worldExperiences: ExperienceInput[] = [
  // Roma
  experience('rome-colosseum', 'rome', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    price: 2,
    at: at(41.8903, 12.4922),
    palette: 'stone',
  }),
  experience('rome-vatican', 'rome', ['culture', 'photography'], {
    minutes: 210,
    price: 2,
    at: at(41.9064, 12.4544),
    palette: 'market',
  }),
  experience('rome-trastevere-evening', 'rome', ['food', 'local-life', 'nightlife', 'romantic'], {
    minutes: 180,
    price: 2,
    at: at(41.8872, 12.4656),
    palette: 'sunset',
  }),
  experience('rome-trevi-walk', 'rome', ['romantic', 'photography', 'city-discovery'], {
    minutes: 120,
    price: 0,
    at: at(41.9008, 12.4831),
    palette: 'city',
  }),
  // Barselona
  experience(
    'barcelona-sagrada-familia',
    'barcelona',
    ['culture', 'photography', 'city-discovery'],
    { minutes: 120, price: 2, at: at(41.4037, 2.1743), palette: 'market' },
  ),
  experience('barcelona-park-guell', 'barcelona', ['photography', 'nature', 'city-discovery'], {
    minutes: 120,
    price: 1,
    at: at(41.4136, 2.1528),
    palette: 'city',
  }),
  experience('barcelona-tapas-night', 'barcelona', ['food', 'nightlife', 'local-life'], {
    minutes: 180,
    price: 2,
    at: at(41.3853, 2.1832),
    palette: 'night',
  }),
  experience('barcelona-barceloneta', 'barcelona', ['sea', 'wellness', 'local-life'], {
    minutes: 180,
    price: 0,
    at: at(41.3784, 2.1925),
    palette: 'sea',
  }),
  // Paris
  experience('paris-louvre', 'paris', ['culture', 'city-discovery'], {
    minutes: 210,
    price: 2,
    at: at(48.8611, 2.3358),
    palette: 'stone',
  }),
  experience('paris-eiffel-sunset', 'paris', ['romantic', 'photography'], {
    minutes: 120,
    price: 2,
    at: at(48.8582, 2.2945),
    palette: 'sunset',
  }),
  experience(
    'paris-montmartre',
    'paris',
    ['romantic', 'local-life', 'photography', 'city-discovery'],
    { minutes: 150, price: 0, at: at(48.8868, 2.343), palette: 'city' },
  ),
  experience('paris-marais-food', 'paris', ['food', 'local-life', 'shopping'], {
    minutes: 150,
    price: 2,
    at: at(48.8628, 2.362),
    palette: 'market',
  }),
  // Prag
  experience('prague-charles-bridge', 'prague', ['romantic', 'photography', 'city-discovery'], {
    minutes: 90,
    price: 0,
    at: at(50.0864, 14.4119),
    palette: 'sunset',
  }),
  experience('prague-castle', 'prague', ['culture', 'photography'], {
    minutes: 180,
    price: 2,
    at: at(50.09, 14.4),
    palette: 'stone',
  }),
  experience('prague-riverside-night', 'prague', ['nightlife', 'local-life'], {
    minutes: 180,
    price: 1,
    at: at(50.0713, 14.4143),
    palette: 'night',
  }),
  experience('prague-old-town', 'prague', ['culture', 'city-discovery', 'photography'], {
    minutes: 120,
    price: 0,
    at: at(50.087, 14.4209),
    palette: 'city',
  }),
  // Ohri
  experience('ohrid-kaneo', 'ohrid', ['romantic', 'photography', 'culture'], {
    minutes: 90,
    price: 0,
    at: at(41.1111, 20.7887),
    palette: 'turquoise',
  }),
  experience('ohrid-saint-naum', 'ohrid', ['nature', 'culture', 'sea'], {
    minutes: 300,
    price: 1,
    at: at(40.9139, 20.7405),
    palette: 'forest',
  }),
  experience('ohrid-old-town', 'ohrid', ['culture', 'local-life', 'city-discovery'], {
    minutes: 150,
    price: 1,
    at: at(41.1121, 20.7941),
    palette: 'stone',
  }),
  experience('ohrid-galicica-hike', 'ohrid', ['nature', 'adventure', 'photography'], {
    minutes: 300,
    price: 1,
    at: at(40.9332, 20.8206),
    palette: 'valley',
  }),
  // Dubai
  experience('dubai-burj-khalifa', 'dubai', ['city-discovery', 'photography'], {
    minutes: 120,
    price: 3,
    at: at(25.1972, 55.2742),
    palette: 'city',
  }),
  experience('dubai-desert-safari', 'dubai', ['adventure', 'nature', 'photography'], {
    minutes: 360,
    price: 3,
    at: at(24.827, 55.641),
    palette: 'valley',
  }),
  experience('dubai-old-souks', 'dubai', ['shopping', 'local-life', 'food', 'culture'], {
    minutes: 150,
    price: 0,
    at: at(25.2675, 55.297),
    palette: 'market',
  }),
  experience('dubai-beach-day', 'dubai', ['sea', 'wellness'], {
    minutes: 240,
    price: 0,
    at: at(25.164, 55.207),
    palette: 'sea',
  }),
  // Petra
  experience('petra-treasury', 'petra', ['culture', 'photography'], {
    minutes: 180,
    price: 3,
    at: at(30.3221, 35.4515),
    palette: 'valley',
  }),
  experience('petra-monastery', 'petra', ['adventure', 'photography', 'nature'], {
    minutes: 210,
    price: 0,
    at: at(30.3378, 35.4311),
    palette: 'stone',
  }),
  experience('petra-wadi-rum', 'petra', ['adventure', 'nature', 'photography', 'romantic'], {
    minutes: 480,
    price: 3,
    at: at(29.5764, 35.42),
    palette: 'sunset',
  }),
  experience('petra-little-petra', 'petra', ['culture', 'local-life'], {
    minutes: 90,
    price: 0,
    at: at(30.3741, 35.448),
    palette: 'olive',
  }),
  // Marakeş
  experience('marrakech-jemaa', 'marrakech', ['food', 'nightlife', 'local-life', 'photography'], {
    minutes: 180,
    price: 1,
    at: at(31.6258, -7.9894),
    palette: 'night',
  }),
  experience('marrakech-souks', 'marrakech', ['shopping', 'local-life', 'culture'], {
    minutes: 180,
    price: 1,
    at: at(31.629, -7.988),
    palette: 'market',
  }),
  experience('marrakech-majorelle', 'marrakech', ['nature', 'photography', 'romantic'], {
    minutes: 90,
    price: 2,
    at: at(31.6428, -8.0031),
    palette: 'forest',
  }),
  experience('marrakech-atlas-day', 'marrakech', ['nature', 'adventure'], {
    minutes: 420,
    price: 2,
    at: at(31.137, -7.919),
    palette: 'valley',
  }),
  // Kahire
  experience('cairo-pyramids', 'cairo', ['culture', 'photography', 'adventure'], {
    minutes: 240,
    price: 2,
    at: at(29.9792, 31.1342),
    palette: 'valley',
  }),
  experience('cairo-khan-el-khalili', 'cairo', ['shopping', 'local-life', 'food', 'culture'], {
    minutes: 180,
    price: 1,
    at: at(30.0475, 31.2622),
    palette: 'market',
  }),
  experience('cairo-grand-museum', 'cairo', ['culture', 'city-discovery'], {
    minutes: 240,
    price: 2,
    at: at(29.995, 31.1193),
    palette: 'stone',
  }),
  experience('cairo-nile-felucca', 'cairo', ['romantic', 'local-life', 'photography'], {
    minutes: 90,
    price: 1,
    at: at(30.044, 31.229),
    palette: 'sunset',
  }),
  // Cape Town
  experience('cape-town-table-mountain', 'cape-town', ['nature', 'adventure', 'photography'], {
    minutes: 210,
    price: 2,
    at: at(-33.9622, 18.4099),
    palette: 'valley',
  }),
  experience('cape-town-penguins', 'cape-town', ['nature', 'photography', 'sea'], {
    minutes: 120,
    price: 1,
    at: at(-34.197, 18.451),
    palette: 'turquoise',
  }),
  experience('cape-town-winelands', 'cape-town', ['food', 'romantic', 'nature'], {
    minutes: 360,
    price: 2,
    at: at(-33.9367, 18.8614),
    palette: 'olive',
  }),
  experience('cape-town-bo-kaap', 'cape-town', ['culture', 'local-life', 'photography', 'food'], {
    minutes: 120,
    price: 1,
    at: at(-33.9208, 18.4153),
    palette: 'city',
  }),
  // Tokyo
  experience('tokyo-sensoji', 'tokyo', ['culture', 'photography', 'local-life'], {
    minutes: 120,
    price: 0,
    at: at(35.7147, 139.7968),
    palette: 'market',
  }),
  experience(
    'tokyo-shibuya-night',
    'tokyo',
    ['nightlife', 'shopping', 'city-discovery', 'photography'],
    { minutes: 180, price: 1, at: at(35.6595, 139.7006), palette: 'night' },
  ),
  experience('tokyo-tsukiji-breakfast', 'tokyo', ['food', 'local-life'], {
    minutes: 120,
    price: 2,
    at: at(35.6655, 139.7707),
    palette: 'market',
  }),
  experience('tokyo-meiji-shrine', 'tokyo', ['nature', 'wellness', 'culture'], {
    minutes: 90,
    price: 0,
    at: at(35.6761, 139.6992),
    palette: 'forest',
  }),
  // Bangkok
  experience('bangkok-grand-palace', 'bangkok', ['culture', 'photography'], {
    minutes: 180,
    price: 2,
    at: at(13.7501, 100.492),
    palette: 'market',
  }),
  experience('bangkok-street-food', 'bangkok', ['food', 'nightlife', 'local-life'], {
    minutes: 180,
    price: 1,
    at: at(13.7411, 100.5083),
    palette: 'night',
  }),
  experience('bangkok-wat-arun', 'bangkok', ['romantic', 'photography', 'culture'], {
    minutes: 120,
    price: 1,
    at: at(13.7436, 100.4889),
    palette: 'sunset',
  }),
  experience('bangkok-massage', 'bangkok', ['wellness', 'culture'], {
    minutes: 120,
    price: 1,
    at: at(13.7464, 100.4936),
    palette: 'turquoise',
  }),
  // Bali
  experience('bali-rice-terraces', 'bali', ['nature', 'photography', 'wellness'], {
    minutes: 150,
    price: 1,
    at: at(-8.37, 115.131),
    palette: 'forest',
  }),
  experience('bali-uluwatu-sunset', 'bali', ['romantic', 'culture', 'photography', 'sea'], {
    minutes: 180,
    price: 1,
    at: at(-8.8289, 115.0853),
    palette: 'sunset',
  }),
  experience('bali-batur-sunrise', 'bali', ['adventure', 'nature', 'photography'], {
    minutes: 420,
    price: 2,
    at: at(-8.2389, 115.3775),
    palette: 'valley',
  }),
  experience('bali-tirta-empul', 'bali', ['wellness', 'culture', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(-8.4164, 115.3147),
    palette: 'turquoise',
  }),
  // New York
  experience(
    'new-york-central-park',
    'new-york',
    ['nature', 'romantic', 'photography', 'wellness'],
    { minutes: 150, price: 0, at: at(40.7822, -73.9653), palette: 'forest' },
  ),
  experience(
    'new-york-brooklyn-bridge',
    'new-york',
    ['photography', 'city-discovery', 'romantic'],
    { minutes: 120, price: 0, at: at(40.7057, -73.9964), palette: 'sunset' },
  ),
  experience('new-york-met-museum', 'new-york', ['culture'], {
    minutes: 210,
    price: 2,
    at: at(40.7794, -73.9631),
    palette: 'stone',
  }),
  experience('new-york-broadway-night', 'new-york', ['nightlife', 'city-discovery', 'culture'], {
    minutes: 210,
    price: 3,
    at: at(40.7575, -73.9858),
    palette: 'night',
  }),
  // Meksiko
  experience('mexico-city-teotihuacan', 'mexico-city', ['culture', 'adventure', 'photography'], {
    minutes: 300,
    price: 1,
    at: at(19.6925, -98.8439),
    palette: 'valley',
  }),
  experience('mexico-city-taco-crawl', 'mexico-city', ['food', 'nightlife', 'local-life'], {
    minutes: 180,
    price: 1,
    at: at(19.418, -99.162),
    palette: 'night',
  }),
  experience('mexico-city-frida', 'mexico-city', ['culture', 'romantic'], {
    minutes: 120,
    price: 2,
    at: at(19.3551, -99.1625),
    palette: 'sea',
  }),
  experience('mexico-city-xochimilco', 'mexico-city', ['local-life', 'nature'], {
    minutes: 180,
    price: 2,
    at: at(19.2521, -99.0934),
    palette: 'forest',
  }),
  // Rio de Janeiro
  experience('rio-christ', 'rio', ['photography', 'culture', 'city-discovery'], {
    minutes: 180,
    price: 2,
    at: at(-22.9519, -43.2106),
    palette: 'valley',
  }),
  experience('rio-sugarloaf', 'rio', ['romantic', 'photography', 'adventure'], {
    minutes: 150,
    price: 3,
    at: at(-22.9494, -43.1567),
    palette: 'sunset',
  }),
  experience('rio-ipanema-beach', 'rio', ['sea', 'wellness', 'local-life'], {
    minutes: 240,
    price: 0,
    at: at(-22.9868, -43.205),
    palette: 'sea',
  }),
  experience('rio-lapa-samba', 'rio', ['nightlife', 'local-life', 'culture'], {
    minutes: 210,
    price: 1,
    at: at(-22.9126, -43.1799),
    palette: 'night',
  }),
  // Cusco
  experience('cusco-machu-picchu', 'cusco', ['culture', 'adventure', 'photography', 'nature'], {
    minutes: 600,
    price: 3,
    at: at(-13.1633, -72.5456),
    palette: 'forest',
  }),
  experience('cusco-san-blas', 'cusco', ['local-life', 'shopping', 'romantic', 'city-discovery'], {
    minutes: 150,
    price: 0,
    at: at(-13.515, -71.975),
    palette: 'stone',
  }),
  experience('cusco-sacred-valley', 'cusco', ['culture', 'nature', 'photography'], {
    minutes: 480,
    price: 2,
    at: at(-13.2581, -72.2633),
    palette: 'valley',
  }),
  experience('cusco-rainbow-mountain', 'cusco', ['adventure', 'nature', 'photography'], {
    minutes: 600,
    price: 2,
    at: at(-13.8702, -71.303),
    palette: 'sunset',
  }),
  // Sidney
  experience('sydney-opera-house', 'sydney', ['culture', 'photography', 'city-discovery'], {
    minutes: 150,
    price: 2,
    at: at(-33.8568, 151.2151),
    palette: 'city',
  }),
  experience('sydney-bondi-coogee', 'sydney', ['sea', 'nature', 'photography', 'wellness'], {
    minutes: 210,
    price: 0,
    at: at(-33.8911, 151.2742),
    palette: 'sea',
  }),
  experience('sydney-manly-ferry', 'sydney', ['sea', 'local-life', 'romantic'], {
    minutes: 240,
    price: 1,
    at: at(-33.7897, 151.2878),
    palette: 'turquoise',
  }),
  experience('sydney-blue-mountains', 'sydney', ['nature', 'adventure', 'photography'], {
    minutes: 480,
    price: 2,
    at: at(-33.7354, 150.315),
    palette: 'forest',
  }),
  // Queenstown
  experience('queenstown-gondola', 'queenstown', ['photography', 'romantic', 'adventure'], {
    minutes: 150,
    price: 2,
    at: at(-45.023, 168.647),
    palette: 'valley',
  }),
  experience('queenstown-bungy', 'queenstown', ['adventure'], {
    minutes: 120,
    price: 3,
    at: at(-45.009, 168.899),
    palette: 'turquoise',
  }),
  experience('queenstown-glenorchy', 'queenstown', ['nature', 'photography', 'adventure'], {
    minutes: 300,
    price: 1,
    at: at(-44.8503, 168.3883),
    palette: 'forest',
  }),
  experience('queenstown-wine-valley', 'queenstown', ['food', 'romantic', 'wellness'], {
    minutes: 240,
    price: 2,
    at: at(-45.0123, 168.9152),
    palette: 'olive',
  }),
  // Positano
  experience('positano-spiaggia-grande', 'positano', ['sea', 'romantic', 'photography'], {
    minutes: 240,
    price: 2,
    at: at(40.6276, 14.4877),
    palette: 'sea',
  }),
  experience('positano-path-of-gods', 'positano', ['nature', 'adventure', 'photography'], {
    minutes: 240,
    price: 0,
    at: at(40.6297, 14.5384),
    palette: 'valley',
  }),
  experience('positano-boat-day', 'positano', ['sea', 'adventure', 'romantic'], {
    minutes: 420,
    price: 3,
    at: at(40.55, 14.2333),
    palette: 'turquoise',
  }),
  experience('positano-ravello', 'positano', ['culture', 'romantic', 'photography', 'wellness'], {
    minutes: 210,
    price: 1,
    at: at(40.6442, 14.6108),
    palette: 'forest',
  }),
  // Hallstatt
  experience('hallstatt-village-walk', 'hallstatt', ['photography', 'romantic', 'city-discovery'], {
    minutes: 120,
    price: 0,
    at: at(47.5634, 13.6491),
    palette: 'forest',
  }),
  experience('hallstatt-salt-mine', 'hallstatt', ['culture', 'adventure'], {
    minutes: 180,
    price: 2,
    at: at(47.562, 13.6393),
    palette: 'stone',
  }),
  experience('hallstatt-five-fingers', 'hallstatt', ['nature', 'adventure', 'photography'], {
    minutes: 240,
    price: 2,
    at: at(47.5268, 13.6917),
    palette: 'valley',
  }),
  experience('hallstatt-lake-boat', 'hallstatt', ['romantic', 'nature', 'wellness'], {
    minutes: 90,
    price: 1,
    at: at(47.5786, 13.6606),
    palette: 'turquoise',
  }),
  // Viyana
  experience('vienna-schonbrunn', 'vienna', ['culture', 'photography', 'romantic'], {
    minutes: 210,
    price: 2,
    at: at(48.1845, 16.3119),
    palette: 'market',
  }),
  experience('vienna-coffeehouse', 'vienna', ['food', 'local-life', 'culture'], {
    minutes: 90,
    price: 2,
    at: at(48.2103, 16.3653),
    palette: 'sunset',
  }),
  experience('vienna-opera-night', 'vienna', ['culture', 'romantic', 'nightlife'], {
    minutes: 180,
    price: 2,
    at: at(48.2033, 16.3692),
    palette: 'night',
  }),
  experience('vienna-klimt', 'vienna', ['culture', 'romantic', 'photography'], {
    minutes: 150,
    price: 2,
    at: at(48.1942, 16.3803),
    palette: 'market',
  }),
  // Venedik
  experience('venice-san-marco', 'venice', ['culture', 'photography', 'city-discovery'], {
    minutes: 180,
    price: 2,
    at: at(45.4344, 12.3397),
    palette: 'market',
  }),
  experience('venice-gondola', 'venice', ['romantic', 'photography'], {
    minutes: 45,
    price: 3,
    at: at(45.4378, 12.3356),
    palette: 'turquoise',
  }),
  experience('venice-burano', 'venice', ['photography', 'local-life', 'shopping'], {
    minutes: 240,
    price: 1,
    at: at(45.486, 12.417),
    palette: 'city',
  }),
  experience('venice-bacari', 'venice', ['food', 'nightlife', 'local-life'], {
    minutes: 150,
    price: 1,
    at: at(45.4438, 12.327),
    palette: 'sunset',
  }),
  // Santorini
  experience('santorini-oia-sunset', 'santorini', ['romantic', 'photography'], {
    minutes: 150,
    price: 0,
    at: at(36.4667, 25.3667),
    palette: 'sunset',
  }),
  experience('santorini-caldera-hike', 'santorini', ['nature', 'adventure', 'photography'], {
    minutes: 240,
    price: 0,
    at: at(36.4333, 25.4167),
    palette: 'valley',
  }),
  experience('santorini-volcano-boat', 'santorini', ['sea', 'adventure', 'nature'], {
    minutes: 300,
    price: 2,
    at: at(36.4, 25.4),
    palette: 'turquoise',
  }),
  experience('santorini-akrotiri', 'santorini', ['culture'], {
    minutes: 120,
    price: 1,
    at: at(36.3514, 25.4036),
    palette: 'stone',
  }),
  // Amsterdam
  experience('amsterdam-rijksmuseum', 'amsterdam', ['culture'], {
    minutes: 180,
    price: 2,
    at: at(52.36, 4.8853),
    palette: 'stone',
  }),
  experience('amsterdam-canal-cruise', 'amsterdam', ['romantic', 'photography', 'city-discovery'], {
    minutes: 90,
    price: 1,
    at: at(52.3636, 4.9025),
    palette: 'turquoise',
  }),
  experience(
    'amsterdam-jordaan',
    'amsterdam',
    ['local-life', 'shopping', 'romantic', 'city-discovery'],
    { minutes: 150, price: 0, at: at(52.38, 4.8869), palette: 'city' },
  ),
  experience('amsterdam-windmills', 'amsterdam', ['nature', 'photography', 'culture'], {
    minutes: 210,
    price: 1,
    at: at(52.4739, 4.8164),
    palette: 'forest',
  }),
  // Londra
  experience('london-british-museum', 'london', ['culture'], {
    minutes: 180,
    price: 0,
    at: at(51.5194, -0.1269),
    palette: 'stone',
  }),
  experience('london-tower-bridge', 'london', ['photography', 'city-discovery', 'culture'], {
    minutes: 150,
    price: 2,
    at: at(51.5056, -0.0753),
    palette: 'city',
  }),
  experience('london-borough-market', 'london', ['food', 'local-life'], {
    minutes: 120,
    price: 2,
    at: at(51.5056, -0.0908),
    palette: 'market',
  }),
  experience('london-west-end', 'london', ['nightlife', 'culture', 'city-discovery'], {
    minutes: 210,
    price: 3,
    at: at(51.5128, -0.1311),
    palette: 'night',
  }),
  // Interlaken
  experience('interlaken-jungfraujoch', 'interlaken', ['nature', 'adventure', 'photography'], {
    minutes: 420,
    price: 3,
    at: at(46.5472, 7.9806),
    palette: 'stone',
  }),
  experience('interlaken-paragliding', 'interlaken', ['adventure', 'photography'], {
    minutes: 90,
    price: 3,
    at: at(46.686, 7.8573),
    palette: 'turquoise',
  }),
  experience('interlaken-lauterbrunnen', 'interlaken', ['nature', 'romantic', 'photography'], {
    minutes: 180,
    price: 0,
    at: at(46.595, 7.9074),
    palette: 'forest',
  }),
  experience('interlaken-lake-brienz', 'interlaken', ['romantic', 'nature', 'wellness', 'sea'], {
    minutes: 180,
    price: 2,
    at: at(46.7167, 7.9667),
    palette: 'turquoise',
  }),
  // Budapeşte
  experience('budapest-szechenyi', 'budapest', ['wellness', 'local-life', 'romantic'], {
    minutes: 180,
    price: 2,
    at: at(47.5186, 19.0819),
    palette: 'turquoise',
  }),
  experience('budapest-danube-night', 'budapest', ['romantic', 'photography', 'city-discovery'], {
    minutes: 90,
    price: 1,
    at: at(47.5069, 19.0456),
    palette: 'night',
  }),
  experience('budapest-ruin-bars', 'budapest', ['nightlife', 'local-life'], {
    minutes: 210,
    price: 1,
    at: at(47.497, 19.0634),
    palette: 'night',
  }),
  experience('budapest-castle-hill', 'budapest', ['culture', 'photography', 'romantic'], {
    minutes: 150,
    price: 1,
    at: at(47.5027, 19.0344),
    palette: 'stone',
  }),
  // Kyoto
  experience('kyoto-fushimi-inari', 'kyoto', ['culture', 'photography', 'nature', 'adventure'], {
    minutes: 150,
    price: 0,
    at: at(34.9672, 135.7728),
    palette: 'sunset',
  }),
  experience('kyoto-bamboo-grove', 'kyoto', ['nature', 'photography', 'romantic', 'wellness'], {
    minutes: 150,
    price: 0,
    at: at(35.0167, 135.6711),
    palette: 'forest',
  }),
  experience('kyoto-gion-evening', 'kyoto', ['culture', 'romantic', 'local-life', 'photography'], {
    minutes: 150,
    price: 1,
    at: at(35.0035, 135.7751),
    palette: 'night',
  }),
  experience('kyoto-nishiki-market', 'kyoto', ['food', 'local-life', 'shopping'], {
    minutes: 120,
    price: 1,
    at: at(35.005, 135.7661),
    palette: 'market',
  }),
  // Seul
  experience('seoul-gyeongbokgung', 'seoul', ['culture', 'photography'], {
    minutes: 150,
    price: 1,
    at: at(37.5799, 126.9768),
    palette: 'market',
  }),
  experience('seoul-gwangjang-market', 'seoul', ['food', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(37.57, 126.999),
    palette: 'market',
  }),
  experience('seoul-hongdae-night', 'seoul', ['nightlife', 'shopping', 'local-life'], {
    minutes: 210,
    price: 1,
    at: at(37.5577, 126.9265),
    palette: 'night',
  }),
  experience('seoul-bukhansan', 'seoul', ['nature', 'adventure', 'photography'], {
    minutes: 300,
    price: 0,
    at: at(37.6608, 126.9933),
    palette: 'forest',
  }),
  // Jaipur
  experience('jaipur-amber-fort', 'jaipur', ['culture', 'photography'], {
    minutes: 180,
    price: 1,
    at: at(26.9859, 75.8507),
    palette: 'sunset',
  }),
  experience('jaipur-hawa-mahal', 'jaipur', ['photography', 'culture', 'city-discovery'], {
    minutes: 90,
    price: 1,
    at: at(26.9239, 75.8267),
    palette: 'market',
  }),
  experience('jaipur-bazaars', 'jaipur', ['shopping', 'local-life'], {
    minutes: 180,
    price: 1,
    at: at(26.9159, 75.8248),
    palette: 'market',
  }),
  experience('jaipur-nahargarh-sunset', 'jaipur', ['romantic', 'nature', 'photography'], {
    minutes: 120,
    price: 1,
    at: at(26.9373, 75.8155),
    palette: 'sunset',
  }),
  // Antalya
  experience(
    'antalya-kaleici',
    'antalya',
    ['culture', 'romantic', 'local-life', 'city-discovery'],
    { minutes: 150, price: 0, at: at(36.885, 30.705), palette: 'stone' },
  ),
  experience('antalya-duden', 'antalya', ['nature', 'photography'], {
    minutes: 75,
    price: 0,
    at: at(36.8509, 30.7831),
    palette: 'turquoise',
  }),
  experience('antalya-aspendos', 'antalya', ['culture', 'photography'], {
    minutes: 120,
    price: 1,
    at: at(36.9389, 31.1722),
    palette: 'stone',
  }),
  experience('antalya-rafting', 'antalya', ['adventure', 'nature'], {
    minutes: 300,
    price: 2,
    at: at(37.1922, 31.1808),
    palette: 'forest',
  }),
  // Trabzon
  experience('trabzon-sumela', 'trabzon', ['culture', 'nature', 'photography'], {
    minutes: 180,
    price: 1,
    at: at(40.69, 39.6583),
    palette: 'forest',
  }),
  experience('trabzon-uzungol', 'trabzon', ['nature', 'photography', 'romantic'], {
    minutes: 240,
    price: 1,
    at: at(40.6192, 40.295),
    palette: 'forest',
  }),
  experience('trabzon-hagia-sophia', 'trabzon', ['culture'], {
    minutes: 75,
    price: 0,
    at: at(41.0033, 39.6961),
    palette: 'stone',
  }),
  experience('trabzon-boztepe-tea', 'trabzon', ['local-life', 'food', 'romantic'], {
    minutes: 90,
    price: 0,
    at: at(40.9982, 39.7315),
    palette: 'sunset',
  }),
  // Pamukkale
  experience('pamukkale-travertines', 'pamukkale', ['nature', 'photography', 'wellness'], {
    minutes: 180,
    price: 2,
    at: at(37.9245, 29.119),
    palette: 'turquoise',
  }),
  experience('pamukkale-hierapolis', 'pamukkale', ['culture', 'photography'], {
    minutes: 150,
    price: 0,
    at: at(37.9268, 29.1292),
    palette: 'stone',
  }),
  experience('pamukkale-antique-pool', 'pamukkale', ['wellness', 'romantic'], {
    minutes: 120,
    price: 2,
    at: at(37.9261, 29.1256),
    palette: 'sea',
  }),
  experience('pamukkale-balloon', 'pamukkale', ['adventure', 'photography', 'romantic'], {
    minutes: 150,
    price: 3,
    at: at(37.919, 29.118),
    palette: 'sunset',
  }),
  // Gaziantep
  experience('gaziantep-zeugma', 'gaziantep', ['culture', 'photography'], {
    minutes: 150,
    price: 1,
    at: at(37.0756, 37.3856),
    palette: 'stone',
  }),
  experience('gaziantep-baklava', 'gaziantep', ['food', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(37.0615, 37.3868),
    palette: 'market',
  }),
  experience(
    'gaziantep-coppersmiths',
    'gaziantep',
    ['shopping', 'local-life', 'culture', 'photography'],
    { minutes: 120, price: 0, at: at(37.0623, 37.3864), palette: 'sunset' },
  ),
  experience('gaziantep-halfeti-boat', 'gaziantep', ['nature', 'romantic', 'photography'], {
    minutes: 300,
    price: 1,
    at: at(37.2289, 37.9457),
    palette: 'turquoise',
  }),
  // Şanlıurfa
  experience('sanliurfa-gobeklitepe', 'sanliurfa', ['culture', 'photography'], {
    minutes: 150,
    price: 1,
    at: at(37.2236, 38.9217),
    palette: 'valley',
  }),
  experience('sanliurfa-balikligol', 'sanliurfa', ['culture', 'local-life', 'romantic'], {
    minutes: 90,
    price: 0,
    at: at(37.1477, 38.7845),
    palette: 'turquoise',
  }),
  experience('sanliurfa-sira-gecesi', 'sanliurfa', ['food', 'nightlife', 'local-life', 'culture'], {
    minutes: 210,
    price: 2,
    at: at(37.151, 38.789),
    palette: 'night',
  }),
  experience('sanliurfa-harran', 'sanliurfa', ['culture', 'photography'], {
    minutes: 150,
    price: 0,
    at: at(36.8708, 39.025),
    palette: 'sunset',
  }),
  // Eskişehir
  experience(
    'eskisehir-odunpazari',
    'eskisehir',
    ['culture', 'photography', 'local-life', 'city-discovery'],
    { minutes: 150, price: 0, at: at(39.7651, 30.5242), palette: 'market' },
  ),
  experience('eskisehir-porsuk', 'eskisehir', ['romantic', 'city-discovery', 'photography'], {
    minutes: 90,
    price: 1,
    at: at(39.777, 30.515),
    palette: 'turquoise',
  }),
  experience('eskisehir-omm', 'eskisehir', ['culture', 'photography', 'city-discovery'], {
    minutes: 90,
    price: 1,
    at: at(39.7648, 30.5225),
    palette: 'stone',
  }),
  experience('eskisehir-bar-street', 'eskisehir', ['nightlife', 'local-life', 'food'], {
    minutes: 180,
    price: 1,
    at: at(39.7796, 30.5146),
    palette: 'night',
  }),
  // Amasra
  experience('amasra-castle-walk', 'amasra', ['culture', 'photography', 'romantic'], {
    minutes: 120,
    price: 0,
    at: at(41.7504, 32.3846),
    palette: 'stone',
  }),
  experience('amasra-fish-supper', 'amasra', ['food', 'romantic', 'local-life'], {
    minutes: 120,
    price: 2,
    at: at(41.7487, 32.384),
    palette: 'sunset',
  }),
  experience('amasra-boat-tour', 'amasra', ['sea', 'photography', 'adventure'], {
    minutes: 60,
    price: 1,
    at: at(41.7467, 32.3876),
    palette: 'sea',
  }),
  experience('amasra-lava-columns', 'amasra', ['nature', 'photography', 'adventure'], {
    minutes: 120,
    price: 0,
    at: at(41.6471, 32.2089),
    palette: 'stone',
  }),
  // Van
  experience('van-akdamar', 'van', ['culture', 'photography', 'nature', 'romantic'], {
    minutes: 210,
    price: 1,
    at: at(38.3417, 43.0353),
    palette: 'turquoise',
  }),
  experience('van-breakfast', 'van', ['food', 'local-life'], {
    minutes: 120,
    price: 1,
    at: at(38.501, 43.383),
    palette: 'market',
  }),
  experience('van-fortress-sunset', 'van', ['culture', 'romantic', 'photography'], {
    minutes: 120,
    price: 1,
    at: at(38.5025, 43.34),
    palette: 'sunset',
  }),
  experience('van-muradiye', 'van', ['nature', 'photography', 'adventure'], {
    minutes: 120,
    price: 0,
    at: at(39.0566, 43.7568),
    palette: 'forest',
  }),
  // Datça
  experience('datca-coves', 'datca', ['sea', 'nature', 'wellness'], {
    minutes: 300,
    price: 1,
    at: at(36.6745, 27.5036),
    palette: 'turquoise',
  }),
  experience('datca-knidos', 'datca', ['culture', 'photography', 'romantic'], {
    minutes: 150,
    price: 1,
    at: at(36.6858, 27.375),
    palette: 'sunset',
  }),
  experience('datca-old-town', 'datca', ['local-life', 'romantic', 'shopping', 'food'], {
    minutes: 120,
    price: 0,
    at: at(36.7391, 27.665),
    palette: 'stone',
  }),
  experience('datca-boat-day', 'datca', ['sea', 'adventure', 'photography'], {
    minutes: 420,
    price: 2,
    at: at(36.7227, 27.69),
    palette: 'sea',
  }),
  // Bursa
  experience('bursa-silk-bazaar', 'bursa', ['shopping', 'culture', 'local-life'], {
    minutes: 120,
    price: 0,
    at: at(40.1843, 29.0635),
    palette: 'market',
  }),
  experience('bursa-cumalikizik', 'bursa', ['culture', 'photography', 'local-life', 'food'], {
    minutes: 180,
    price: 0,
    at: at(40.175, 29.1731),
    palette: 'olive',
  }),
  experience('bursa-uludag', 'bursa', ['nature', 'adventure', 'photography'], {
    minutes: 360,
    price: 2,
    at: at(40.0706, 29.2215),
    palette: 'stone',
  }),
  experience('bursa-thermal-bath', 'bursa', ['wellness', 'culture'], {
    minutes: 120,
    price: 1,
    at: at(40.2022, 29.0239),
    palette: 'turquoise',
  }),
];
