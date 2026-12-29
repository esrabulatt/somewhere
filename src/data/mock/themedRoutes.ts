import { route, stop } from './routeBuilder';

import type { RouteInput } from '@/data/schemas';

/** A second and third way to spend a trip in each city, each with its own mood. */
export const themedRoutes: RouteInput[] = [
  route('kas-lycian-cities', 'kas', 'culture', [
    [
      stop('Ksanthos', '09:30', 90, [36.3572, 29.3203], { hasNote: true }),
      stop('Letoon', '11:30', 60, [36.3316, 29.2896]),
      stop('Patara Antik Kenti', '14:00', 120, [36.2611, 29.3179]),
      stop('Patara Plajı', '17:00', 120, [36.2716, 29.2896], { hasNote: true }),
    ],
    [
      stop('Kaputaş Plajı', '09:30', 180, [36.229, 29.4497], { experienceId: 'kas-kaputas' }),
      stop('Kalkan', '14:00', 150, [36.2653, 29.4153]),
      stop('Uzun Çarşı', '19:00', 120, [36.2005, 29.639], { experienceId: 'kas-old-town-evening' }),
    ],
  ]),
  route('kas-active-days', 'kas', 'adventure', [
    [
      stop('Saklıkent Kanyonu', '10:00', 240, [36.4483, 29.4478], { hasNote: true }),
      stop('Kaş Antik Tiyatrosu', '18:30', 60, [36.201, 29.634]),
    ],
    [
      stop('Kaş Limanı', '09:00', 240, [36.199, 29.64], { experienceId: 'kas-diving' }),
      stop('Limanağzı', '14:30', 150, [36.1725, 29.6503]),
    ],
    [
      stop('Üçağız', '08:30', 300, [36.195, 29.844], { experienceId: 'kas-kekova-kayak' }),
      stop('Kaleköy (Simena)', '14:00', 120, [36.189, 29.862]),
    ],
  ]),
  route('bozcaada-sea-days', 'bozcaada', 'sea', [
    [
      stop('Ayazma Plajı', '10:00', 240, [39.8121, 26.0097], {
        experienceId: 'bozcaada-ayazma',
        hasNote: true,
      }),
      stop('Habbele Plajı', '15:00', 150, [39.8166, 26.0016]),
      stop('Polente Feneri', '19:00', 90, [39.8365, 25.9636], {
        experienceId: 'bozcaada-sunset-polente',
      }),
    ],
    [
      stop('Bozcaada Limanı', '10:00', 45, [39.8346, 26.0728]),
      stop('Bozcaada Kalesi', '11:00', 120, [39.835, 26.071], {
        experienceId: 'bozcaada-castle-streets',
      }),
      stop('Bozcaada Çarşısı', '18:00', 120, [39.834, 26.069]),
    ],
  ]),
  route('bozcaada-vineyards-and-hills', 'bozcaada', 'food', [
    [
      stop('Bozcaada Müzesi', '10:30', 75, [39.8349, 26.0695]),
      stop('Meryem Ana Kilisesi', '12:00', 30, [39.8353, 26.0689]),
      stop('Bağ yolu', '15:00', 180, [39.818, 26.056], {
        experienceId: 'bozcaada-vineyards',
        hasNote: true,
      }),
    ],
    [
      stop('Göztepe', '09:30', 90, [39.842, 26.0531]),
      stop('Ayazma Manastırı', '12:00', 45, [39.8138, 26.0146]),
      stop('Bozcaada Çarşısı', '18:00', 120, [39.834, 26.069]),
    ],
  ]),
  route('ayvalik-old-town', 'ayvalik', 'culture', [
    [
      stop('Saatli Cami', '10:00', 60, [39.3191, 26.6941], { hasNote: true }),
      stop('Zeytinyağı fabrikası', '12:00', 90, [39.315, 26.695], {
        experienceId: 'ayvalik-olive-oil',
      }),
      stop('Şeytan Sofrası', '18:30', 90, [39.2891, 26.6432], {
        experienceId: 'ayvalik-seytan-sofrasi',
      }),
    ],
    [
      stop('Rahmi M. Koç Müzesi', '10:30', 90, [39.3336, 26.6583]),
      stop('Sevim ve Necdet Kent Kütüphanesi', '12:30', 60, [39.3359, 26.6594], { hasNote: true }),
      stop('Cunda Rum evleri', '15:00', 120, [39.3329, 26.6588], {
        experienceId: 'ayvalik-cunda-streets',
      }),
    ],
  ]),
  route('ayvalik-beach-days', 'ayvalik', 'sea', [
    [
      stop('Sarımsaklı Plajı', '10:00', 300, [39.265, 26.67], {
        experienceId: 'ayvalik-sarimsakli',
      }),
      stop('Şeytan Sofrası', '18:30', 90, [39.2891, 26.6432], {
        experienceId: 'ayvalik-seytan-sofrasi',
      }),
    ],
    [
      stop('Ortunç Koyu', '10:00', 240, [39.336, 26.6175], { hasNote: true }),
      stop('Cunda sahili', '18:30', 120, [39.3317, 26.658]),
    ],
  ]),
  route('mardin-midyat-stones', 'mardin', 'photography', [
    [
      stop('Midyat Konuk Evi', '10:00', 60, [37.4175, 41.3765], { hasNote: true }),
      stop('Midyat eski çarşısı', '11:30', 120, [37.4153, 41.3733]),
      stop('Mor Gabriel Manastırı', '15:00', 90, [37.3239, 41.536], { hasNote: true }),
    ],
    [
      stop('Zinciriye Medresesi', '09:30', 75, [37.3125, 40.733], {
        experienceId: 'mardin-old-town',
      }),
      stop('Mardin Çarşısı', '13:00', 120, [37.313, 40.736], { experienceId: 'mardin-bazaar' }),
      stop('Kasımiye Medresesi', '17:30', 90, [37.308, 40.727]),
    ],
  ]),
  route('mardin-faiths-and-flavours', 'mardin', 'food', [
    [
      stop('Ulu Cami', '10:00', 60, [37.3127, 40.7393]),
      stop('Kırklar Kilisesi', '11:30', 45, [37.3135, 40.7328]),
      stop('Mardin Müzesi', '14:00', 75, [37.3138, 40.7346]),
      stop('Teras restoranı', '19:30', 120, [37.3118, 40.7345], { experienceId: 'mardin-kitchen' }),
    ],
    [
      stop('Deyrulzafaran Manastırı', '10:00', 90, [37.2994, 40.7928], {
        experienceId: 'mardin-deyrulzafaran',
      }),
      stop('Savur', '13:30', 180, [37.5368, 40.8874], { hasNote: true }),
    ],
  ]),
  route('safranbolu-canyon-days', 'safranbolu', 'nature', [
    [
      stop('Tokatlı Kanyonu', '10:00', 120, [41.2738, 32.6864], { hasNote: true }),
      stop('İncekaya Su Kemeri', '12:30', 45, [41.2821, 32.685]),
      stop('Kristal Cam Teras', '14:00', 45, [41.266, 32.7], {
        experienceId: 'safranbolu-crystal-terrace',
      }),
    ],
    [
      stop('Bulak Mencilis Mağarası', '10:00', 90, [41.2738, 32.6246], { hasNote: true }),
      stop('Cinci Hamamı', '15:00', 90, [41.2412, 32.6905], {
        experienceId: 'safranbolu-cinci-hamam',
      }),
    ],
  ]),
  route('safranbolu-old-trades', 'safranbolu', 'local-life', [
    [
      stop('Cinci Hanı', '10:00', 60, [41.2446, 32.6933]),
      stop('Arasta Çarşısı', '11:30', 120, [41.2415, 32.6915], {
        experienceId: 'safranbolu-bazaar',
      }),
      stop('Kaymakamlar Evi', '14:30', 90, [41.2425, 32.693], {
        experienceId: 'safranbolu-mansions',
      }),
    ],
    [
      stop('Yörük Köyü', '10:30', 180, [41.262, 32.77], { hasNote: true }),
      stop('Cinci Hamamı', '16:00', 90, [41.2412, 32.6905], {
        experienceId: 'safranbolu-cinci-hamam',
      }),
    ],
  ]),
  route('istanbul-historic-peninsula', 'istanbul', 'culture', [
    [
      stop('Ayasofya', '09:00', 90, [41.0085, 28.98]),
      stop('Yerebatan Sarnıcı', '11:00', 60, [41.0085, 28.9784]),
      stop('Topkapı Sarayı', '13:00', 180, [41.013, 28.9841], { hasNote: true }),
      stop('Sultanahmet Camii', '17:00', 45, [41.0054, 28.9769], { hasNote: true }),
    ],
    [
      stop('Kapalıçarşı', '10:00', 120, [41.011, 28.9675], { hasNote: true }),
      stop('Süleymaniye Camii', '13:00', 60, [41.0162, 28.964]),
      stop('Mısır Çarşısı', '15:00', 90, [41.0165, 28.9705]),
    ],
  ]),
  route('istanbul-bosphorus', 'istanbul', 'romantic', [
    [
      stop('Dolmabahçe Sarayı', '10:00', 150, [41.039, 28.9998], { hasNote: true }),
      stop('Ortaköy', '13:30', 90, [41.0472, 29.0267]),
      stop('Rumeli Hisarı', '16:00', 75, [41.0849, 29.0567]),
    ],
    [
      stop('Kadıköy–Karaköy vapuru', '10:00', 45, [40.9925, 29.023], {
        experienceId: 'istanbul-ferry',
      }),
      stop('Kuzguncuk', '12:00', 150, [41.0322, 29.036]),
      stop('Kız Kulesi', '17:30', 90, [41.021, 29.0041], { hasNote: true }),
    ],
  ]),
  route('bodrum-peninsula-bays', 'bodrum', 'sea', [
    [
      stop('Bitez', '10:00', 180, [37.042, 27.3786]),
      stop('Karaincir Plajı', '14:30', 150, [36.9745, 27.2992], { hasNote: true }),
      stop('Turgutreis', '19:00', 90, [37.0058, 27.2578]),
    ],
    [
      stop('Bodrum Limanı', '10:30', 360, [37.03, 27.43], { experienceId: 'bodrum-boat-trip' }),
      stop('Gümüşlük', '19:00', 120, [37.056, 27.231], { experienceId: 'bodrum-gumusluk-sunset' }),
    ],
  ]),
  route('bodrum-ancient-city', 'bodrum', 'culture', [
    [
      stop('Halikarnas Mozolesi', '10:00', 60, [37.0379, 27.4241], { hasNote: true }),
      stop('Bodrum Antik Tiyatrosu', '11:30', 45, [37.0402, 27.4215]),
      stop('Bodrum Kalesi', '15:00', 150, [37.032, 27.429], { experienceId: 'bodrum-castle' }),
    ],
    [
      stop('Zeki Müren Sanat Müzesi', '10:30', 60, [37.0303, 27.4397]),
      stop('Milta Marina', '14:00', 90, [37.035, 27.421]),
      stop('Bodrum Yel Değirmenleri', '18:00', 60, [37.0258, 27.414]),
    ],
  ]),
  route('ayder-storm-valley', 'ayder', 'photography', [
    [
      stop('Çamlıhemşin', '10:00', 60, [41.0456, 41.0057]),
      stop('Şenyuva Köprüsü', '11:30', 45, [40.9975, 40.9748]),
      stop('Zilkale', '13:00', 75, [40.9594, 40.9632]),
      stop('Palovit Şelalesi', '15:00', 60, [40.9408, 40.9927], { hasNote: true }),
    ],
    [
      stop('Huser Yaylası', '10:00', 180, [40.9724, 41.1173], {
        experienceId: 'ayder-plateau-walk',
      }),
      stop('Ayder Kaplıcası', '16:00', 90, [40.953, 41.102], { experienceId: 'ayder-hot-spring' }),
    ],
  ]),
  route('ayder-cloud-plateaus', 'ayder', 'local-life', [
    [
      stop('Çamlıhemşin', '09:00', 60, [41.0456, 41.0057], { hasNote: true }),
      stop('Sal Yaylası', '11:00', 120, [40.9631, 41.01]),
      stop('Pokut Yaylası', '14:00', 180, [40.96, 41.0205]),
    ],
    [
      stop('Gelin Tülü Şelalesi', '09:30', 60, [40.955, 41.106]),
      stop('Yayla lokantası', '11:30', 90, [40.9535, 41.104], { experienceId: 'ayder-muhlama' }),
      stop('Ayder Kaplıcası', '15:00', 90, [40.953, 41.102], { experienceId: 'ayder-hot-spring' }),
    ],
  ]),
  route('kapadokya-villages', 'kapadokya', 'culture', [
    [
      stop('Zelve Açık Hava Müzesi', '09:30', 120, [38.6657, 34.8653]),
      stop('Devrent Vadisi', '12:30', 45, [38.6751, 34.8843]),
      stop('Avanos', '14:30', 120, [38.715, 34.847], { experienceId: 'kapadokya-pottery' }),
    ],
    [
      stop('Ortahisar Kalesi', '09:30', 60, [38.6204, 34.8645]),
      stop('Mustafapaşa', '11:30', 120, [38.5834, 34.8969]),
      stop('Kaymaklı Yeraltı Şehri', '15:00', 90, [38.4599, 34.7525], { hasNote: true }),
    ],
  ]),
  route('fethiye-ancient-lycia', 'fethiye', 'culture', [
    [
      stop('Amintas Kaya Mezarları', '09:00', 60, [36.6186, 29.1181]),
      stop('Tlos', '11:00', 90, [36.554, 29.4187], { hasNote: true }),
      stop('Saklıkent Kanyonu', '14:00', 150, [36.4483, 29.4478]),
    ],
    [
      stop('Kayaköy', '09:30', 120, [36.5781, 29.0875]),
      stop('Gemiler Koyu', '12:30', 240, [36.5592, 29.06]),
      stop('Fethiye Balık Pazarı', '19:00', 120, [36.623, 29.11], {
        experienceId: 'fethiye-fish-market',
      }),
    ],
  ]),
  route('fethiye-easy-beaches', 'fethiye', 'sea', [
    [
      stop('Ölüdeniz Plajı', '10:00', 300, [36.549, 29.115], { hasNote: true }),
      stop('Fethiye Balık Pazarı', '19:00', 120, [36.623, 29.11], {
        experienceId: 'fethiye-fish-market',
      }),
    ],
    [
      stop('Kelebekler Vadisi', '10:00', 300, [36.4974, 29.1271], {
        experienceId: 'fethiye-butterfly-valley',
      }),
      stop('Çalış Plajı', '18:30', 90, [36.667, 29.1055]),
    ],
  ]),
  route('gokceada-west-coast', 'gokceada', 'sea', [
    [
      stop('Laz Koyu', '10:30', 180, [40.1004, 25.7641]),
      stop('Gizli Liman', '15:00', 180, [40.1248, 25.6725], { hasNote: true }),
    ],
    [
      stop('Yıldız Koyu', '10:00', 150, [40.2339, 25.9044]),
      stop('Aydıncık Plajı', '14:30', 150, [40.13, 25.96], { experienceId: 'gokceada-aydincik' }),
      stop('Kaleköy', '19:00', 120, [40.232, 25.905], { experienceId: 'gokceada-kalekoy' }),
    ],
  ]),
  route('gokceada-villages', 'gokceada', 'culture', [
    [
      stop('Zeytinli Köyü', '10:30', 120, [40.174, 25.864], { experienceId: 'gokceada-zeytinli' }),
      stop('Dereköy', '14:00', 90, [40.1514, 25.771], { hasNote: true }),
      stop('Kaleköy', '18:00', 120, [40.232, 25.905], { experienceId: 'gokceada-kalekoy' }),
    ],
    [
      stop('Tepeköy', '09:30', 120, [40.19, 25.84], { experienceId: 'gokceada-organic-breakfast' }),
      stop('Aydıncık Plajı', '14:00', 180, [40.13, 25.96], { experienceId: 'gokceada-aydincik' }),
    ],
  ]),
  route('izmir-ephesus-sirince', 'izmir', 'culture', [
    [
      stop('Efes Antik Kenti', '09:00', 180, [37.9404, 27.3393], { hasNote: true }),
      stop('Meryem Ana Evi', '13:00', 60, [37.9116, 27.334]),
      stop('Şirince', '15:30', 150, [37.9424, 27.4328]),
    ],
    [
      stop('Kemeraltı Çarşısı', '10:30', 180, [38.419, 27.132], {
        experienceId: 'izmir-kemeralti',
      }),
      stop('Kordon', '18:30', 90, [38.433, 27.14], { experienceId: 'izmir-kordon-sunset' }),
    ],
  ]),
  route('izmir-cesme-alacati', 'izmir', 'sea', [
    [
      stop('Ilıca Plajı', '10:00', 240, [38.3092, 26.3772], { hasNote: true }),
      stop('Çeşme Kalesi', '15:30', 60, [38.3236, 26.304]),
      stop('Alaçatı', '18:30', 150, [38.2848, 26.3745]),
    ],
    [
      stop('Urla Sanat Sokağı', '10:30', 120, [38.3228, 26.7673]),
      stop('Urla bağ yolu', '14:00', 180, [38.33, 26.77], { experienceId: 'izmir-urla-wine' }),
    ],
  ]),
  route('kotor-mountain-road', 'kotor', 'nature', [
    [
      stop('Njeguši', '10:00', 75, [42.4313, 18.8248], { hasNote: true }),
      stop('Njegošev mauzolej', '12:00', 90, [42.4001, 18.8375]),
      stop('Cetinje', '15:00', 120, [42.3896, 18.9246]),
    ],
    [
      stop('Tvrđava San Giovanni', '08:30', 150, [42.426, 18.774], {
        experienceId: 'kotor-fortress-climb',
      }),
      stop('Dobrota', '12:30', 180, [42.4297, 18.768]),
    ],
  ]),
  route('kotor-adriatic-coast', 'kotor', 'sea', [
    [
      stop('Budva Stari Grad', '10:00', 150, [42.2783, 18.838], { hasNote: true }),
      stop('Sveti Stefan', '14:00', 180, [42.2559, 18.8912], { hasNote: true }),
    ],
    [
      stop('Kotor Limanı', '10:00', 240, [42.425, 18.768], { experienceId: 'kotor-bay-boat' }),
      stop('Katedrala Svetog Tripuna', '16:00', 45, [42.4242, 18.7715]),
      stop('Stari Grad', '18:00', 120, [42.4247, 18.7712], { experienceId: 'kotor-old-town' }),
    ],
  ]),
  route('sarajevo-trebevic-views', 'sarajevo', 'nature', [
    [
      stop('Trebevićka žičara', '10:00', 60, [43.8477, 18.4426]),
      stop('Olimpijska bob staza', '11:30', 90, [43.8411, 18.4514], { hasNote: true }),
      stop('Bijela tabija', '17:30', 75, [43.8594, 18.4445]),
    ],
    [
      stop('Vrelo Bosne', '10:00', 150, [43.822, 18.2694]),
      stop('Tunel Spasa', '14:00', 90, [43.8197, 18.3383], { experienceId: 'sarajevo-tunnel' }),
    ],
  ]),
  route('sarajevo-east-meets-west', 'sarajevo', 'city-discovery', [
    [
      stop('Vijećnica', '10:00', 60, [43.8592, 18.4333]),
      stop('Latinska ćuprija', '11:30', 30, [43.8576, 18.4289], { hasNote: true }),
      stop('Kahvehane', '13:00', 60, [43.859, 18.43], { experienceId: 'sarajevo-coffee' }),
    ],
    [
      stop('Başçarşı', '10:00', 150, [43.8597, 18.4313], { experienceId: 'sarajevo-bascarsija' }),
      stop('Avaz Twist Tower', '15:00', 60, [43.8611, 18.402]),
      stop('Žuta Tabija', '18:30', 75, [43.8617, 18.4384], {
        experienceId: 'sarajevo-yellow-fortress',
      }),
    ],
  ]),
  route('lisbon-sintra-and-coast', 'lisbon', 'romantic', [
    [
      stop('Palácio da Pena', '09:30', 150, [38.7876, -9.3906], { hasNote: true }),
      stop('Quinta da Regaleira', '13:30', 120, [38.7951, -9.3962]),
      stop('Cabo da Roca', '17:30', 75, [38.7809, -9.4994]),
    ],
    [
      stop('Belém', '10:00', 180, [38.697, -9.2063], { experienceId: 'lisbon-belem' }),
      stop('LX Factory', '15:00', 120, [38.7026, -9.1787]),
    ],
  ]),
  route('lisbon-food-and-nights', 'lisbon', 'nightlife', [
    [
      stop('Mercado da Ribeira', '12:30', 90, [38.707, -9.1457]),
      stop('Miradouro da Senhora do Monte', '18:00', 60, [38.7191, -9.1329]),
      stop('Fado evi', '20:30', 120, [38.7117, -9.129], { experienceId: 'lisbon-fado' }),
    ],
    [
      stop('Tramvay 28', '10:00', 60, [38.7139, -9.1334], { experienceId: 'lisbon-tram-28' }),
      stop('LX Factory', '14:00', 150, [38.7026, -9.1787]),
      stop('Bairro Alto', '21:00', 180, [38.7134, -9.1456], { hasNote: true }),
    ],
  ]),
  route('tbilisi-mtskheta-and-views', 'tbilisi', 'culture', [
    [
      stop('Jvari Manastırı', '10:00', 60, [41.8383, 44.7335], { hasNote: true }),
      stop('Svetitskhoveli Katedrali', '12:00', 75, [41.8423, 44.721]),
      stop('Gürcü sofrası', '19:30', 150, [41.6941, 44.8015], { experienceId: 'tbilisi-supra' }),
    ],
    [
      stop('Barış Köprüsü', '10:00', 45, [41.693, 44.8083]),
      stop('Narikala', '11:30', 90, [41.688, 44.8086], { experienceId: 'tbilisi-narikala' }),
      stop('Mtatsminda', '17:00', 120, [41.693, 44.7795]),
    ],
  ]),
  route('tbilisi-kakheti-wine', 'tbilisi', 'romantic', [
    [
      stop('Bodbe Manastırı', '11:00', 60, [41.6067, 45.9329]),
      stop('Sighnaghi', '13:00', 240, [41.619, 45.9228], { hasNote: true }),
    ],
    [
      stop('Abanotubani', '11:00', 90, [41.688, 44.811], { experienceId: 'tbilisi-sulphur-baths' }),
      stop('Fabrika', '18:00', 150, [41.7096, 44.8028]),
    ],
  ]),
];
