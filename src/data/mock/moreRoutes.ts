import { route, stop } from './routeBuilder';

import type { RouteInput } from '@/data/schemas';

/** Three routes for each of the cities of `moreCities`. */
export const moreRoutes: RouteInput[] = [
  // Porto
  route('porto-tiles-and-towers', 'porto', 'culture', [
    [
      stop('São Bento Garı', '09:30', 45, [41.1456, -8.6103], { hasNote: true }),
      stop('Livraria Lello', '10:30', 60, [41.1469, -8.6147], { experienceId: 'porto-lello' }),
      stop('Clérigos Kulesi', '12:00', 60, [41.1457, -8.6146]),
    ],
    [
      stop('Porto Katedrali', '10:00', 60, [41.1428, -8.6113]),
      stop('Palácio da Bolsa', '11:30', 60, [41.1414, -8.6154]),
      stop('Ribeira', '17:30', 120, [41.1406, -8.613], { experienceId: 'porto-ribeira' }),
    ],
  ]),
  route('porto-cellars-and-markets', 'porto', 'food', [
    [
      stop('Bolhão Pazarı', '10:00', 90, [41.1494, -8.6071], { hasNote: true }),
      stop('Gaia şarap mahzenleri', '15:00', 120, [41.1372, -8.614], {
        experienceId: 'porto-port-cellars',
      }),
      stop('Ribeira', '19:00', 120, [41.1406, -8.613], { experienceId: 'porto-ribeira' }),
    ],
    [
      stop('Foz do Douro', '10:30', 150, [41.1469, -8.678], { experienceId: 'porto-foz' }),
      stop('Matosinhos balık lokantaları', '13:30', 120, [41.1833, -8.692]),
      stop('Serralves', '16:30', 120, [41.1585, -8.6577]),
    ],
  ]),
  route('porto-river-and-ocean', 'porto', 'romantic', [
    [
      stop('I. Luís Köprüsü', '09:30', 45, [41.1399, -8.6093]),
      stop('Ribeira', '11:00', 120, [41.1406, -8.613], { experienceId: 'porto-ribeira' }),
      stop('Gaia şarap mahzenleri', '17:00', 120, [41.1372, -8.614], {
        experienceId: 'porto-port-cellars',
      }),
    ],
    [
      stop('Serralves', '10:00', 150, [41.1585, -8.6577]),
      stop('Foz do Douro', '17:00', 180, [41.1469, -8.678], {
        experienceId: 'porto-foz',
        hasNote: true,
      }),
    ],
  ]),
  // Floransa
  route('florence-renaissance-days', 'florence', 'culture', [
    [
      stop('Floransa Katedrali', '09:00', 120, [43.7731, 11.2569], { hasNote: true }),
      stop('Accademia Galerisi', '12:00', 75, [43.7769, 11.2589]),
      stop('Santa Croce Bazilikası', '16:00', 60, [43.7684, 11.2627]),
    ],
    [
      stop('Uffizi Galerisi', '09:00', 180, [43.7683, 11.2553], {
        experienceId: 'florence-uffizi',
      }),
      stop('Piazza della Signoria', '12:30', 45, [43.7697, 11.2556]),
      stop('Palazzo Pitti', '15:00', 120, [43.7652, 11.2501]),
    ],
  ]),
  route('florence-tuscan-table', 'florence', 'food', [
    [
      stop('Mercato Centrale', '11:30', 90, [43.7767, 11.2533], {
        experienceId: 'florence-mercato',
      }),
      stop('Ponte Vecchio', '15:00', 45, [43.768, 11.2532]),
      stop('Santo Spirito', '19:00', 150, [43.7673, 11.2483], { hasNote: true }),
    ],
    [
      stop('Fiesole', '10:30', 210, [43.8072, 11.2919], { hasNote: true }),
      stop('Santa Croce Bazilikası', '16:30', 60, [43.7684, 11.2627]),
    ],
  ]),
  route('florence-gardens-and-sunsets', 'florence', 'romantic', [
    [
      stop('Boboli Bahçeleri', '09:30', 150, [43.7625, 11.2483], {
        experienceId: 'florence-boboli',
      }),
      stop('Santo Spirito', '13:00', 90, [43.7673, 11.2483]),
      stop('Piazzale Michelangelo', '18:30', 90, [43.7628, 11.2651], {
        experienceId: 'florence-piazzale-sunset',
      }),
    ],
    [
      stop('Ponte Vecchio', '08:30', 45, [43.768, 11.2532]),
      stop('San Miniato al Monte', '11:00', 60, [43.7598, 11.2647]),
      stop('Piazza della Signoria', '19:00', 90, [43.7697, 11.2556]),
    ],
  ]),
  // Sevilla
  route('seville-palaces-and-towers', 'seville', 'culture', [
    [
      stop('Real Alcázar', '09:30', 150, [37.3831, -5.9903], { experienceId: 'seville-alcazar' }),
      stop('Sevilla Katedrali', '13:00', 120, [37.3859, -5.9931], {
        experienceId: 'seville-cathedral',
      }),
      stop('Santa Cruz', '17:00', 90, [37.3857, -5.9885]),
    ],
    [
      stop('Plaza de España', '09:30', 90, [37.3769, -5.9869], { hasNote: true }),
      stop('María Luisa Parkı', '11:00', 75, [37.3748, -5.9886]),
      stop('Casa de Pilatos', '17:00', 75, [37.3899, -5.9871]),
    ],
  ]),
  route('seville-flamenco-nights', 'seville', 'nightlife', [
    [
      stop('Triana Pazarı', '11:30', 90, [37.3858, -6.0033]),
      stop('Torre del Oro', '18:30', 45, [37.3824, -5.9965]),
      stop('Triana', '20:30', 150, [37.3855, -6.0035], { experienceId: 'seville-triana-flamenco' }),
    ],
    [
      stop('Las Setas', '19:00', 75, [37.3933, -5.9919], { experienceId: 'seville-setas' }),
      stop('Alameda de Hércules', '21:00', 180, [37.399, -5.994], { hasNote: true }),
    ],
  ]),
  route('seville-tapas-trail', 'seville', 'food', [
    [
      stop('Calle Feria Pazarı', '11:00', 90, [37.3995, -5.9915]),
      stop('Las Setas', '13:00', 75, [37.3933, -5.9919], { experienceId: 'seville-setas' }),
      stop('Santa Cruz', '20:00', 150, [37.3857, -5.9885], { hasNote: true }),
    ],
    [
      stop('Triana Pazarı', '11:00', 120, [37.3858, -6.0033]),
      stop('María Luisa Parkı', '17:00', 90, [37.3748, -5.9886]),
      stop('Calle Betis', '20:00', 150, [37.383, -6.0005]),
    ],
  ]),
  // Nice
  route('nice-riviera-days', 'nice', 'sea', [
    [
      stop('Promenade des Anglais', '10:00', 180, [43.6945, 7.262], {
        experienceId: 'nice-promenade-beach',
      }),
      stop('Cours Saleya', '13:30', 75, [43.6955, 7.2745], { experienceId: 'nice-cours-saleya' }),
      stop('Kale Tepesi', '18:00', 90, [43.6951, 7.2797], { hasNote: true }),
    ],
    [
      stop('Villefranche-sur-Mer', '10:00', 180, [43.705, 7.3125], {
        experienceId: 'nice-villefranche',
      }),
      stop('Saint-Jean-Cap-Ferrat', '14:30', 150, [43.6833, 7.3333]),
    ],
  ]),
  route('nice-cliffs-and-villas', 'nice', 'romantic', [
    [
      stop('Èze', '09:30', 180, [43.7286, 7.3617], { experienceId: 'nice-eze' }),
      stop('Villa Ephrussi de Rothschild', '14:30', 120, [43.6967, 7.3285]),
      stop('Place Masséna', '20:00', 60, [43.6973, 7.2701]),
    ],
    [
      stop('Antibes', '10:30', 240, [43.5808, 7.1239], { hasNote: true }),
      stop('Kale Tepesi', '18:30', 75, [43.6951, 7.2797]),
    ],
  ]),
  route('nice-markets-and-matisse', 'nice', 'culture', [
    [
      stop('Libération Pazarı', '09:30', 75, [43.7118, 7.2616]),
      stop('Matisse Müzesi', '11:30', 90, [43.7194, 7.2761]),
      stop('Place Masséna', '17:00', 60, [43.6973, 7.2701]),
    ],
    [
      stop('Cours Saleya', '09:00', 90, [43.6955, 7.2745], { experienceId: 'nice-cours-saleya' }),
      stop('Kale Tepesi', '11:30', 75, [43.6951, 7.2797]),
    ],
  ]),
  // Atina
  route('athens-ancient-athens', 'athens', 'culture', [
    [
      stop('Akropolis', '08:00', 150, [37.9715, 23.7266], { experienceId: 'athens-acropolis' }),
      stop('Akropolis Müzesi', '11:30', 120, [37.9691, 23.7283]),
      stop('Anafiotika', '17:30', 90, [37.9722, 23.7278], { experienceId: 'athens-anafiotika' }),
    ],
    [
      stop('Antik Agora', '09:00', 105, [37.975, 23.7225]),
      stop('Ulusal Arkeoloji Müzesi', '12:30', 150, [37.9892, 23.7322]),
      stop('Likavittos Tepesi', '18:30', 75, [37.9778, 23.7417], { hasNote: true }),
    ],
  ]),
  route('athens-tavernas-and-bars', 'athens', 'nightlife', [
    [
      stop('Varvakios Pazarı', '11:00', 90, [37.9803, 23.7269]),
      stop('Monastiraki', '17:00', 90, [37.9764, 23.7236]),
      stop('Psyri', '20:30', 180, [37.9778, 23.725], { experienceId: 'athens-psyri-night' }),
    ],
    [
      stop('Ulusal Bahçe', '12:00', 75, [37.9742, 23.7383]),
      stop('Panathinaiko Stadyumu', '14:00', 60, [37.9683, 23.7411]),
      stop('Plaka', '20:00', 180, [37.9722, 23.7306]),
    ],
  ]),
  route('athens-coast-and-capes', 'athens', 'sea', [
    [
      stop('Vouliagmeni', '10:00', 240, [37.8078, 23.7856], { hasNote: true }),
      stop('Sounion', '17:00', 180, [37.652, 24.026], { experienceId: 'athens-sounion' }),
    ],
    [
      stop('Anafiotika', '09:30', 90, [37.9722, 23.7278], { experienceId: 'athens-anafiotika' }),
      stop('Ulusal Bahçe', '12:00', 75, [37.9742, 23.7383]),
      stop('Likavittos Tepesi', '18:30', 75, [37.9778, 23.7417]),
    ],
  ]),
  // Mostar
  route('mostar-bridge-and-bazaar', 'mostar', 'culture', [
    [
      stop('Stari Most', '08:30', 120, [43.3373, 17.815], { experienceId: 'mostar-old-bridge' }),
      stop('Koski Mehmed Paşa Camii', '11:00', 60, [43.3392, 17.8146], { hasNote: true }),
      stop('Eğri Köprü', '18:00', 45, [43.3371, 17.8135]),
    ],
    [
      stop('Blagaj Tekkesi', '10:00', 120, [43.2568, 17.903], { experienceId: 'mostar-blagaj' }),
      stop('Počitelj', '14:00', 120, [43.1333, 17.7333], { experienceId: 'mostar-pocitelj' }),
    ],
  ]),
  route('mostar-waterfalls-and-springs', 'mostar', 'nature', [
    [
      stop('Kravica Şelaleleri', '10:00', 210, [43.1541, 17.6037], {
        experienceId: 'mostar-kravica',
      }),
      stop('Počitelj', '15:30', 120, [43.1333, 17.7333], { experienceId: 'mostar-pocitelj' }),
    ],
    [
      stop('Blagaj Tekkesi', '09:30', 120, [43.2568, 17.903], { experienceId: 'mostar-blagaj' }),
      stop('Stari Most', '18:00', 90, [43.3373, 17.815], { experienceId: 'mostar-old-bridge' }),
    ],
  ]),
  route('mostar-slow-herzegovina', 'mostar', 'romantic', [
    [
      stop('Stari Most', '07:30', 90, [43.3373, 17.815], { experienceId: 'mostar-old-bridge' }),
      stop('Eğri Köprü', '10:00', 45, [43.3371, 17.8135]),
      stop('Koski Mehmed Paşa Camii', '18:30', 60, [43.3392, 17.8146]),
    ],
    [
      stop('Počitelj', '09:30', 120, [43.1333, 17.7333], { experienceId: 'mostar-pocitelj' }),
      stop('Blagaj Tekkesi', '13:00', 150, [43.2568, 17.903], {
        experienceId: 'mostar-blagaj',
        hasNote: true,
      }),
    ],
  ]),
  // Edinburgh
  route('edinburgh-castle-to-palace', 'edinburgh', 'culture', [
    [
      stop('Edinburgh Kalesi', '09:30', 150, [55.9486, -3.2008], {
        experienceId: 'edinburgh-castle',
      }),
      stop('Royal Mile', '13:00', 90, [55.9506, -3.1856], { hasNote: true }),
      stop('Holyrood Sarayı', '15:30', 90, [55.9525, -3.1725]),
    ],
    [
      stop('İskoçya Ulusal Müzesi', '10:00', 150, [55.9469, -3.19]),
      stop('Victoria Street', '13:30', 60, [55.9487, -3.1937]),
      stop('Calton Tepesi', '18:00', 60, [55.9553, -3.1822]),
    ],
  ]),
  route('edinburgh-hills-and-water', 'edinburgh', 'nature', [
    [
      stop('Arthur’s Seat', '09:30', 150, [55.9442, -3.1619], {
        experienceId: 'edinburgh-arthurs-seat',
      }),
      stop('Portobello Plajı', '14:30', 120, [55.9535, -3.109]),
    ],
    [
      stop('Dean Village', '09:30', 90, [55.952, -3.218], {
        experienceId: 'edinburgh-dean-village',
      }),
      stop('Stockbridge', '11:30', 90, [55.9597, -3.2086]),
      stop('Kraliyet Botanik Bahçesi', '14:00', 120, [55.965, -3.21]),
    ],
  ]),
  route('edinburgh-pubs-and-drams', 'edinburgh', 'nightlife', [
    [
      stop('Scotch Whisky Experience', '15:00', 75, [55.9489, -3.1956]),
      stop('Victoria Street', '17:00', 60, [55.9487, -3.1937]),
      stop('Grassmarket', '19:00', 150, [55.9475, -3.1961], {
        experienceId: 'edinburgh-grassmarket',
      }),
    ],
    [
      stop('Calton Tepesi', '16:00', 60, [55.9553, -3.1822]),
      stop('Leith', '18:30', 180, [55.976, -3.17], { hasNote: true }),
    ],
  ]),
  // Osaka
  route('osaka-kitchen-of-japan', 'osaka', 'food', [
    [
      stop('Kuromon Pazarı', '10:00', 90, [34.6654, 135.5066], { hasNote: true }),
      stop('Shinsaibashi', '14:00', 120, [34.6725, 135.5]),
      stop('Dōtonbori', '18:30', 180, [34.6687, 135.5013], { experienceId: 'osaka-dotonbori' }),
    ],
    [
      stop('Shitennō-ji', '10:00', 75, [34.6539, 135.5164]),
      stop('Shinsekai', '12:30', 150, [34.6523, 135.506], { experienceId: 'osaka-shinsekai' }),
      stop('Nakazakichō', '16:30', 120, [34.7073, 135.505]),
    ],
  ]),
  route('osaka-neon-nights', 'osaka', 'nightlife', [
    [
      stop('Osaka Kalesi', '15:00', 90, [34.6872, 135.5258]),
      stop('Shinsaibashi', '17:30', 90, [34.6725, 135.5]),
      stop('Dōtonbori', '20:00', 180, [34.6687, 135.5013], { experienceId: 'osaka-dotonbori' }),
    ],
    [
      stop('Nakazakichō', '15:00', 120, [34.7073, 135.505]),
      stop('Umeda Sky Building', '17:30', 90, [34.7053, 135.4897], {
        experienceId: 'osaka-umeda-sky',
      }),
    ],
  ]),
  route('osaka-castle-and-bay', 'osaka', 'city-discovery', [
    [
      stop('Osaka Kalesi', '09:30', 120, [34.6872, 135.5258], { hasNote: true }),
      stop('Sumiyoshi Taisha', '13:30', 75, [34.6128, 135.4929]),
      stop('Umeda Sky Building', '17:30', 90, [34.7053, 135.4897], {
        experienceId: 'osaka-umeda-sky',
      }),
    ],
    [
      stop('Kaiyūkan', '10:00', 180, [34.6545, 135.4289], { experienceId: 'osaka-kaiyukan' }),
      stop('Shinsekai', '17:00', 150, [34.6523, 135.506], { experienceId: 'osaka-shinsekai' }),
    ],
  ]),
  // Chiang Mai
  route('chiang-mai-temples-and-monks', 'chiang-mai', 'culture', [
    [
      stop('Wat Phra Singh', '09:00', 75, [18.7888, 98.9812]),
      stop('Wat Chedi Luang', '11:00', 90, [18.7869, 98.9864], {
        experienceId: 'chiang-mai-old-city',
      }),
      stop('Wat Sri Suphan', '17:00', 60, [18.7787, 98.9834], { hasNote: true }),
    ],
    [
      stop('Wat Phra That Doi Suthep', '08:30', 120, [18.805, 98.9216]),
      stop('Wat Umong', '13:00', 90, [18.7832, 98.9513]),
    ],
  ]),
  route('chiang-mai-lanna-kitchen', 'chiang-mai', 'food', [
    [
      stop('Tay yemeği okulu', '09:00', 270, [18.7915, 98.9885], {
        experienceId: 'chiang-mai-cooking',
      }),
      stop('Tha Phae Kapısı', '16:30', 60, [18.7878, 98.9933]),
      stop('Gece Pazarı', '19:00', 150, [18.7859, 99.0007], {
        experienceId: 'chiang-mai-night-bazaar',
      }),
    ],
    [
      stop('Warorot Pazarı', '09:30', 90, [18.7902, 99.0007]),
      stop('Nimman', '14:00', 150, [18.799, 98.968]),
    ],
  ]),
  route('chiang-mai-mountains', 'chiang-mai', 'nature', [
    [
      stop('Doi Inthanon', '09:30', 420, [18.5875, 98.4867], {
        experienceId: 'chiang-mai-doi-inthanon',
      }),
    ],
    [
      stop('Doi Pui', '09:00', 150, [18.8316, 98.888], { hasNote: true }),
      stop('Wat Phra That Doi Suthep', '12:30', 105, [18.805, 98.9216]),
      stop('Nimman', '17:30', 150, [18.799, 98.968]),
    ],
  ]),
  // Luksor
  route('luxor-temples-of-thebes', 'luxor', 'culture', [
    [
      stop('Karnak Tapınağı', '07:30', 180, [25.7183, 32.6583], { experienceId: 'luxor-karnak' }),
      stop('Luksor Müzesi', '16:00', 90, [25.7075, 32.6447]),
      stop('Luksor Tapınağı', '18:00', 90, [25.7, 32.6392], { hasNote: true }),
    ],
    [
      stop('Krallar Vadisi', '07:00', 180, [25.7408, 32.6022], {
        experienceId: 'luxor-valley-of-the-kings',
      }),
      stop('Hatşepsut Tapınağı', '10:30', 105, [25.7383, 32.6066], {
        experienceId: 'luxor-hatshepsut',
      }),
      stop('Memnon Heykelleri', '13:00', 20, [25.7206, 32.6106]),
    ],
  ]),
  route('luxor-nile-romance', 'luxor', 'romantic', [
    [
      stop('Luksor Tapınağı', '09:00', 90, [25.7, 32.6392]),
      stop('Nil kıyısı', '16:30', 120, [25.7005, 32.6385], { experienceId: 'luxor-felucca' }),
    ],
    [
      stop('Hatşepsut Tapınağı', '07:30', 105, [25.7383, 32.6066], {
        experienceId: 'luxor-hatshepsut',
      }),
      stop('Deir el-Medina', '10:00', 75, [25.7283, 32.6014], { hasNote: true }),
      stop('Nil kıyısı', '17:00', 90, [25.7005, 32.6385]),
    ],
  ]),
  route('luxor-desert-tombs', 'luxor', 'adventure', [
    [
      stop('Krallar Vadisi', '06:30', 180, [25.7408, 32.6022], {
        experienceId: 'luxor-valley-of-the-kings',
      }),
      stop('Kraliçeler Vadisi', '10:30', 90, [25.7275, 32.5931]),
    ],
    [
      stop('Medinet Habu', '07:30', 105, [25.7197, 32.6008]),
      stop('Ramesseum', '10:00', 60, [25.7278, 32.6106]),
      stop('Karnak Tapınağı', '15:30', 120, [25.7183, 32.6583], { experienceId: 'luxor-karnak' }),
    ],
  ]),
  // San Francisco
  route('san-francisco-icons', 'san-francisco', 'city-discovery', [
    [
      stop('Alcatraz Adası', '09:00', 180, [37.8267, -122.4228], {
        experienceId: 'san-francisco-alcatraz',
      }),
      stop('Hyde Caddesi tramvayı', '14:00', 90, [37.8022, -122.419], {
        experienceId: 'san-francisco-cable-car',
      }),
      stop('Lombard Street', '16:00', 30, [37.8021, -122.4187]),
    ],
    [
      stop('Golden Gate Köprüsü', '10:00', 120, [37.8197, -122.4786], { hasNote: true }),
      stop('Palace of Fine Arts', '13:30', 60, [37.8028, -122.4483]),
      stop('Twin Peaks', '18:00', 60, [37.7516, -122.4477]),
    ],
  ]),
  route('san-francisco-neighbourhood-tables', 'san-francisco', 'food', [
    [
      stop('Mission', '11:00', 180, [37.7519, -122.4124], {
        experienceId: 'san-francisco-mission',
      }),
      stop('Dolores Park', '15:00', 90, [37.7597, -122.4261]),
    ],
    [
      stop('Ferry Building', '09:30', 90, [37.7955, -122.3937], { hasNote: true }),
      stop('Chinatown', '12:00', 120, [37.7942, -122.4069]),
      stop('North Beach', '18:30', 150, [37.8003, -122.4102]),
    ],
  ]),
  route('san-francisco-coast-and-redwoods', 'san-francisco', 'nature', [
    [
      stop('Lands End', '09:30', 150, [37.7849, -122.5055], {
        experienceId: 'san-francisco-lands-end',
      }),
      stop('Golden Gate Parkı', '13:30', 150, [37.7697, -122.4769]),
      stop('Baker Plajı', '18:00', 75, [37.7932, -122.484]),
    ],
    [
      stop('Muir Woods', '09:30', 150, [37.8919, -122.5708], { hasNote: true }),
      stop('Golden Gate Köprüsü', '15:00', 90, [37.8197, -122.4786]),
    ],
  ]),
  // Batum
  route('batumi-black-sea-days', 'batumi', 'sea', [
    [
      stop('Batum Bulvarı', '10:00', 150, [41.6525, 41.634], { experienceId: 'batumi-boulevard' }),
      stop('Alfabe Kulesi', '17:00', 45, [41.6559, 41.6394]),
      stop('Ali ile Nino Heykeli', '20:00', 30, [41.6567, 41.643], { hasNote: true }),
    ],
    [
      stop('Gonio Kalesi', '10:00', 75, [41.5731, 41.5736]),
      stop('Kvariati', '12:00', 240, [41.5453, 41.5636]),
    ],
  ]),
  route('batumi-green-adjara', 'batumi', 'nature', [
    [
      stop('Batum Botanik Bahçesi', '09:30', 180, [41.6927, 41.7198], {
        experienceId: 'batumi-botanical-garden',
      }),
      stop('Petra Kalesi', '14:00', 75, [41.7683, 41.7533]),
    ],
    [
      stop('Mtirala Milli Parkı', '10:00', 300, [41.6975, 41.8895], {
        experienceId: 'batumi-mtirala',
      }),
      stop('Piazza', '19:00', 150, [41.6496, 41.641]),
    ],
  ]),
  route('batumi-city-nights', 'batumi', 'nightlife', [
    [
      stop('Avrupa Meydanı', '17:00', 60, [41.6507, 41.6366]),
      stop('Piazza', '19:00', 180, [41.6496, 41.641], { experienceId: 'batumi-old-town' }),
    ],
    [
      stop('Argo Teleferiği', '17:30', 75, [41.6477, 41.648]),
      stop('Batum Bulvarı', '20:00', 150, [41.6525, 41.634], { experienceId: 'batumi-boulevard' }),
    ],
  ]),
];
