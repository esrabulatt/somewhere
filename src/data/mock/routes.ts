import { at } from './helpers';

import type { RouteInput, RouteStopInput } from '@/data/schemas';

/** Stop ids (`d<day>-s<n>`) and content keys are derived, so drafts only hold the facts. */
type StopDraft = Omit<RouteStopInput, 'id' | 'noteKey'> & { hasNote?: true };

function route(id: string, cityId: string, primaryVibe: string, days: StopDraft[][]): RouteInput {
  return {
    id,
    cityId,
    titleKey: `routes.${id}.title`,
    primaryVibe,
    durationDays: days.length,
    days: days.map((stops, dayIndex) => ({
      dayNumber: dayIndex + 1,
      titleKey: `routes.${id}.days.${dayIndex + 1}`,
      stops: stops.map(({ hasNote, ...stop }, stopIndex) => {
        const stopId = `d${dayIndex + 1}-s${stopIndex + 1}`;
        return hasNote
          ? { ...stop, id: stopId, noteKey: `routes.${id}.notes.${stopId}` }
          : { ...stop, id: stopId };
      }),
    })),
  };
}

export const routes: RouteInput[] = [
  route('kas-slow-coast', 'kas', 'sea', [
    [
      {
        name: 'Kaputaş Plajı',
        time: '09:30',
        durationMinutes: 180,
        coordinates: at(36.229, 29.4497),
        experienceId: 'kas-kaputas',
        hasNote: true,
      },
      { name: 'Limanağzı', time: '14:00', durationMinutes: 150, coordinates: at(36.1925, 29.646) },
      {
        name: 'Uzun Çarşı',
        time: '19:00',
        durationMinutes: 120,
        coordinates: at(36.2005, 29.639),
        experienceId: 'kas-old-town-evening',
      },
    ],
    [
      {
        name: 'Üçağız',
        time: '08:30',
        durationMinutes: 240,
        coordinates: at(36.195, 29.844),
        experienceId: 'kas-kekova-kayak',
        hasNote: true,
      },
      {
        name: 'Kaleköy (Simena)',
        time: '13:30',
        durationMinutes: 120,
        coordinates: at(36.189, 29.862),
      },
      {
        name: 'Kaş Antik Tiyatrosu',
        time: '18:30',
        durationMinutes: 60,
        coordinates: at(36.201, 29.634),
      },
    ],
    [
      {
        name: 'Kaş Limanı',
        time: '09:00',
        durationMinutes: 240,
        coordinates: at(36.199, 29.64),
        experienceId: 'kas-diving',
      },
      {
        name: 'Büyük Çakıl Plajı',
        time: '15:00',
        durationMinutes: 150,
        coordinates: at(36.194, 29.652),
      },
    ],
  ]),
  route('bozcaada-island-weekend', 'bozcaada', 'romantic', [
    [
      {
        name: 'Bozcaada Kalesi',
        time: '10:00',
        durationMinutes: 120,
        coordinates: at(39.835, 26.071),
        experienceId: 'bozcaada-castle-streets',
        hasNote: true,
      },
      {
        name: 'Bağ yolu',
        time: '14:00',
        durationMinutes: 180,
        coordinates: at(39.818, 26.056),
        experienceId: 'bozcaada-vineyards',
      },
      {
        name: 'Polente Feneri',
        time: '19:00',
        durationMinutes: 90,
        coordinates: at(39.817, 25.981),
        experienceId: 'bozcaada-sunset-polente',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Ayazma Plajı',
        time: '10:00',
        durationMinutes: 240,
        coordinates: at(39.798, 26.035),
        experienceId: 'bozcaada-ayazma',
      },
      {
        name: 'Ayazma Manastırı',
        time: '15:00',
        durationMinutes: 45,
        coordinates: at(39.799, 26.038),
      },
      {
        name: 'Bozcaada Çarşısı',
        time: '18:00',
        durationMinutes: 120,
        coordinates: at(39.834, 26.069),
      },
    ],
  ]),
  route('ayvalik-cunda-days', 'ayvalik', 'food', [
    [
      {
        name: 'Cunda Rum evleri',
        time: '10:00',
        durationMinutes: 150,
        coordinates: at(39.326, 26.655),
        experienceId: 'ayvalik-cunda-streets',
      },
      {
        name: 'Taksiyarhis Anıt Müzesi',
        time: '13:00',
        durationMinutes: 60,
        coordinates: at(39.3266, 26.653),
      },
      {
        name: 'Cunda sahili',
        time: '19:30',
        durationMinutes: 150,
        coordinates: at(39.3245, 26.658),
      },
    ],
    [
      {
        name: 'Zeytinyağı fabrikası',
        time: '10:00',
        durationMinutes: 120,
        coordinates: at(39.315, 26.695),
        experienceId: 'ayvalik-olive-oil',
      },
      {
        name: 'Sarımsaklı Plajı',
        time: '13:00',
        durationMinutes: 180,
        coordinates: at(39.265, 26.67),
        experienceId: 'ayvalik-sarimsakli',
      },
      {
        name: 'Şeytan Sofrası',
        time: '18:30',
        durationMinutes: 90,
        coordinates: at(39.256, 26.649),
        experienceId: 'ayvalik-seytan-sofrasi',
        hasNote: true,
      },
    ],
  ]),
  route('mardin-stone-city', 'mardin', 'culture', [
    [
      {
        name: 'Zinciriye Medresesi',
        time: '09:30',
        durationMinutes: 90,
        coordinates: at(37.3125, 40.733),
        experienceId: 'mardin-old-town',
      },
      {
        name: 'Kasımiye Medresesi',
        time: '11:30',
        durationMinutes: 75,
        coordinates: at(37.308, 40.727),
      },
      {
        name: 'Mardin Çarşısı',
        time: '15:00',
        durationMinutes: 150,
        coordinates: at(37.313, 40.736),
        experienceId: 'mardin-bazaar',
      },
      {
        name: 'Teras restoranı',
        time: '19:30',
        durationMinutes: 120,
        coordinates: at(37.3118, 40.7345),
        experienceId: 'mardin-kitchen',
      },
    ],
    [
      {
        name: 'Deyrulzafaran Manastırı',
        time: '10:00',
        durationMinutes: 120,
        coordinates: at(37.298, 40.774),
        experienceId: 'mardin-deyrulzafaran',
        hasNote: true,
      },
      {
        name: 'Dara Antik Kenti',
        time: '14:00',
        durationMinutes: 150,
        coordinates: at(37.176, 40.944),
        hasNote: true,
      },
    ],
  ]),
  route('safranbolu-weekend', 'safranbolu', 'culture', [
    [
      {
        name: 'Kaymakamlar Evi',
        time: '10:00',
        durationMinutes: 75,
        coordinates: at(41.2425, 32.693),
        experienceId: 'safranbolu-mansions',
      },
      {
        name: 'Arasta Çarşısı',
        time: '12:00',
        durationMinutes: 120,
        coordinates: at(41.2415, 32.6915),
        experienceId: 'safranbolu-bazaar',
      },
      {
        name: 'Cinci Hamamı',
        time: '16:00',
        durationMinutes: 90,
        coordinates: at(41.2412, 32.6905),
        experienceId: 'safranbolu-cinci-hamam',
      },
    ],
    [
      {
        name: 'Kristal Cam Teras',
        time: '10:00',
        durationMinutes: 90,
        coordinates: at(41.266, 32.7),
        experienceId: 'safranbolu-crystal-terrace',
        hasNote: true,
      },
      { name: 'Yörük Köyü', time: '13:00', durationMinutes: 150, coordinates: at(41.262, 32.77) },
    ],
  ]),
  route('istanbul-flavours', 'istanbul', 'food', [
    [
      {
        name: 'Kadıköy Çarşısı',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(40.9905, 29.0255),
        experienceId: 'istanbul-kadikoy-market',
      },
      { name: 'Moda Sahili', time: '15:00', durationMinutes: 120, coordinates: at(40.98, 29.026) },
      {
        name: 'Kadıköy–Karaköy vapuru',
        time: '18:00',
        durationMinutes: 30,
        coordinates: at(41.0, 28.99),
        experienceId: 'istanbul-ferry',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Galata Kulesi',
        time: '10:00',
        durationMinutes: 90,
        coordinates: at(41.0256, 28.9744),
        experienceId: 'istanbul-galata',
      },
      { name: 'Çukurcuma', time: '13:00', durationMinutes: 120, coordinates: at(41.03, 28.98) },
      {
        name: 'Kılıç Ali Paşa Hamamı',
        time: '16:30',
        durationMinutes: 90,
        coordinates: at(41.027, 28.979),
        experienceId: 'istanbul-hamam',
        hasNote: true,
      },
    ],
  ]),
  route('istanbul-night-out', 'istanbul', 'nightlife', [
    [
      {
        name: 'İstiklal Caddesi',
        time: '18:00',
        durationMinutes: 90,
        coordinates: at(41.034, 28.978),
      },
      {
        name: 'Nevizade Sokağı',
        time: '20:00',
        durationMinutes: 120,
        coordinates: at(41.036, 28.977),
      },
      {
        name: 'Beyoğlu barları',
        time: '22:30',
        durationMinutes: 180,
        coordinates: at(41.033, 28.976),
        experienceId: 'istanbul-beyoglu-night',
        hasNote: true,
      },
    ],
    [
      { name: 'Moda', time: '17:00', durationMinutes: 120, coordinates: at(40.98, 29.026) },
      {
        name: 'Kadıköy Barlar Sokağı',
        time: '21:00',
        durationMinutes: 180,
        coordinates: at(40.988, 29.028),
      },
    ],
  ]),
  route('bodrum-sea-and-night', 'bodrum', 'nightlife', [
    [
      {
        name: 'Bodrum Kalesi',
        time: '10:00',
        durationMinutes: 150,
        coordinates: at(37.032, 27.429),
        experienceId: 'bodrum-castle',
      },
      { name: 'Milta Marina', time: '16:00', durationMinutes: 90, coordinates: at(37.035, 27.421) },
      {
        name: 'Barlar Sokağı',
        time: '22:00',
        durationMinutes: 180,
        coordinates: at(37.033, 27.433),
        experienceId: 'bodrum-bar-street',
      },
    ],
    [
      {
        name: 'Bodrum Limanı',
        time: '10:30',
        durationMinutes: 420,
        coordinates: at(37.03, 27.43),
        experienceId: 'bodrum-boat-trip',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Gümüşlük',
        time: '17:00',
        durationMinutes: 180,
        coordinates: at(37.056, 27.231),
        experienceId: 'bodrum-gumusluk-sunset',
        hasNote: true,
      },
    ],
  ]),
  route('ayder-plateau-trail', 'ayder', 'nature', [
    [
      {
        name: 'Ayder Kaplıcası',
        time: '15:00',
        durationMinutes: 90,
        coordinates: at(40.953, 41.102),
        experienceId: 'ayder-hot-spring',
        hasNote: true,
      },
      {
        name: 'Yayla lokantası',
        time: '19:00',
        durationMinutes: 90,
        coordinates: at(40.9535, 41.104),
        experienceId: 'ayder-muhlama',
      },
    ],
    [
      {
        name: 'Gelin Tülü Şelalesi',
        time: '09:00',
        durationMinutes: 60,
        coordinates: at(40.955, 41.106),
      },
      {
        name: 'Huser Yaylası',
        time: '11:00',
        durationMinutes: 240,
        coordinates: at(40.938, 41.079),
        experienceId: 'ayder-plateau-walk',
      },
    ],
    [
      {
        name: 'Yukarı Kavrun',
        time: '08:00',
        durationMinutes: 360,
        coordinates: at(40.92, 41.15),
        experienceId: 'ayder-kackar-trek',
        hasNote: true,
      },
    ],
  ]),
  route('kapadokya-sunrise', 'kapadokya', 'romantic', [
    [
      {
        name: 'Balon kalkış alanı',
        time: '05:30',
        durationMinutes: 180,
        coordinates: at(38.651, 34.853),
        experienceId: 'kapadokya-balloon',
        hasNote: true,
      },
      {
        name: 'Göreme Açık Hava Müzesi',
        time: '10:30',
        durationMinutes: 150,
        coordinates: at(38.64, 34.845),
        experienceId: 'kapadokya-goreme-museum',
      },
      {
        name: 'Uçhisar Kalesi',
        time: '17:30',
        durationMinutes: 90,
        coordinates: at(38.63, 34.805),
      },
    ],
    [
      {
        name: 'Avanos',
        time: '10:00',
        durationMinutes: 150,
        coordinates: at(38.715, 34.847),
        experienceId: 'kapadokya-pottery',
      },
      { name: 'Paşabağ', time: '15:00', durationMinutes: 90, coordinates: at(38.672, 34.853) },
    ],
  ]),
  route('kapadokya-valleys', 'kapadokya', 'nature', [
    [
      {
        name: 'Güvercinlik Vadisi',
        time: '08:30',
        durationMinutes: 150,
        coordinates: at(38.635, 34.815),
      },
      {
        name: 'Kızılçukur Vadisi',
        time: '16:00',
        durationMinutes: 180,
        coordinates: at(38.655, 34.867),
        experienceId: 'kapadokya-valley-hike',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Derinkuyu Yeraltı Şehri',
        time: '10:00',
        durationMinutes: 120,
        coordinates: at(38.374, 34.735),
        experienceId: 'kapadokya-underground-city',
        hasNote: true,
      },
      {
        name: 'Ihlara Vadisi',
        time: '14:00',
        durationMinutes: 180,
        coordinates: at(38.244, 34.303),
      },
    ],
  ]),
  route('fethiye-lycian-blue', 'fethiye', 'nature', [
    [
      {
        name: 'Babadağ',
        time: '10:00',
        durationMinutes: 90,
        coordinates: at(36.534, 29.188),
        experienceId: 'fethiye-oludeniz-paragliding',
        hasNote: true,
      },
      {
        name: 'Ölüdeniz Plajı',
        time: '13:00',
        durationMinutes: 240,
        coordinates: at(36.549, 29.115),
      },
    ],
    [
      {
        name: 'Kelebekler Vadisi',
        time: '10:00',
        durationMinutes: 360,
        coordinates: at(36.525, 29.096),
        experienceId: 'fethiye-butterfly-valley',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Faralya',
        time: '08:30',
        durationMinutes: 300,
        coordinates: at(36.507, 29.13),
        experienceId: 'fethiye-lycian-way',
      },
      {
        name: 'Fethiye Balık Pazarı',
        time: '19:00',
        durationMinutes: 120,
        coordinates: at(36.623, 29.11),
        experienceId: 'fethiye-fish-market',
      },
    ],
  ]),
  route('gokceada-slow-island', 'gokceada', 'local-life', [
    [
      {
        name: 'Tepeköy',
        time: '09:30',
        durationMinutes: 120,
        coordinates: at(40.19, 25.84),
        experienceId: 'gokceada-organic-breakfast',
        hasNote: true,
      },
      {
        name: 'Zeytinli Köyü',
        time: '12:30',
        durationMinutes: 120,
        coordinates: at(40.174, 25.864),
        experienceId: 'gokceada-zeytinli',
      },
      {
        name: 'Kaleköy',
        time: '18:00',
        durationMinutes: 120,
        coordinates: at(40.232, 25.905),
        experienceId: 'gokceada-kalekoy',
      },
    ],
    [
      {
        name: 'Aydıncık Plajı',
        time: '10:00',
        durationMinutes: 300,
        coordinates: at(40.13, 25.96),
        experienceId: 'gokceada-aydincik',
      },
      { name: 'Kuzu Limanı', time: '17:00', durationMinutes: 60, coordinates: at(40.228, 25.937) },
    ],
  ]),
  route('izmir-kordon-and-bazaar', 'izmir', 'food', [
    [
      {
        name: 'Kemeraltı Çarşısı',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(38.419, 27.132),
        experienceId: 'izmir-kemeralti',
      },
      {
        name: 'Kızlarağası Hanı',
        time: '13:30',
        durationMinutes: 60,
        coordinates: at(38.418, 27.13),
      },
      {
        name: 'Kordon',
        time: '18:30',
        durationMinutes: 120,
        coordinates: at(38.433, 27.14),
        experienceId: 'izmir-kordon-sunset',
      },
    ],
    [
      {
        name: 'Urla bağ yolu',
        time: '11:00',
        durationMinutes: 240,
        coordinates: at(38.33, 26.77),
        experienceId: 'izmir-urla-wine',
        hasNote: true,
      },
      {
        name: 'Alsancak',
        time: '21:00',
        durationMinutes: 180,
        coordinates: at(38.437, 27.145),
        experienceId: 'izmir-alsancak-night',
      },
    ],
  ]),
  route('kotor-bay-days', 'kotor', 'culture', [
    [
      {
        name: 'Stari Grad',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(42.4247, 18.7712),
        experienceId: 'kotor-old-town',
      },
      {
        name: 'Tvrđava San Giovanni',
        time: '17:00',
        durationMinutes: 150,
        coordinates: at(42.426, 18.774),
        experienceId: 'kotor-fortress-climb',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Kotor Limanı',
        time: '10:00',
        durationMinutes: 300,
        coordinates: at(42.425, 18.768),
        experienceId: 'kotor-bay-boat',
      },
    ],
    [
      {
        name: 'Perast',
        time: '10:00',
        durationMinutes: 240,
        coordinates: at(42.486, 18.699),
        experienceId: 'kotor-perast',
        hasNote: true,
      },
    ],
  ]),
  route('sarajevo-old-town-days', 'sarajevo', 'culture', [
    [
      {
        name: 'Başçarşı',
        time: '10:00',
        durationMinutes: 150,
        coordinates: at(43.8597, 18.4313),
        experienceId: 'sarajevo-bascarsija',
      },
      {
        name: 'Kahvehane',
        time: '13:30',
        durationMinutes: 60,
        coordinates: at(43.859, 18.43),
        experienceId: 'sarajevo-coffee',
      },
      {
        name: 'Žuta Tabija',
        time: '18:30',
        durationMinutes: 90,
        coordinates: at(43.8617, 18.4384),
        experienceId: 'sarajevo-yellow-fortress',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Tunel Spasa',
        time: '10:00',
        durationMinutes: 120,
        coordinates: at(43.8197, 18.3383),
        experienceId: 'sarajevo-tunnel',
        hasNote: true,
      },
    ],
  ]),
  route('lisbon-hills-days', 'lisbon', 'culture', [
    [
      {
        name: 'Alfama',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(38.7114, -9.13),
        experienceId: 'lisbon-alfama',
      },
      {
        name: 'Tramvay 28',
        time: '14:30',
        durationMinutes: 60,
        coordinates: at(38.7139, -9.1334),
        experienceId: 'lisbon-tram-28',
        hasNote: true,
      },
      {
        name: 'Fado evi',
        time: '20:30',
        durationMinutes: 150,
        coordinates: at(38.7117, -9.129),
        experienceId: 'lisbon-fado',
      },
    ],
    [
      {
        name: 'Belém',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(38.697, -9.2063),
        experienceId: 'lisbon-belem',
        hasNote: true,
      },
    ],
  ]),
  route('tbilisi-old-quarter-days', 'tbilisi', 'food', [
    [
      {
        name: 'Eski Tiflis',
        time: '10:00',
        durationMinutes: 180,
        coordinates: at(41.69, 44.807),
        experienceId: 'tbilisi-old-town',
      },
      {
        name: 'Narikala',
        time: '15:00',
        durationMinutes: 120,
        coordinates: at(41.688, 44.8086),
        experienceId: 'tbilisi-narikala',
        hasNote: true,
      },
    ],
    [
      {
        name: 'Abanotubani',
        time: '10:00',
        durationMinutes: 90,
        coordinates: at(41.688, 44.811),
        experienceId: 'tbilisi-sulphur-baths',
        hasNote: true,
      },
      {
        name: 'Gürcü sofrası',
        time: '19:30',
        durationMinutes: 150,
        coordinates: at(41.6941, 44.8015),
        experienceId: 'tbilisi-supra',
      },
    ],
  ]),
];
