import { route, stop } from './routeBuilder';

import type { RouteInput } from '@/data/schemas';

/** Three routes for each of the cities of `worldCities`. */
export const worldRoutes: RouteInput[] = [
  // Roma
  route('rome-eternal-city', 'rome', 'culture', [
    [
      stop('Kolezyum', '09:00', 150, [41.8903, 12.4922], {
        experienceId: 'rome-colosseum',
        hasNote: true,
      }),
      stop('Roma Forumu', '12:00', 90, [41.8922, 12.4852]),
      stop('Trevi Çeşmesi', '17:00', 45, [41.9008, 12.4831], { experienceId: 'rome-trevi-walk' }),
    ],
    [
      stop('Vatikan Müzeleri', '09:00', 210, [41.9064, 12.4544], { experienceId: 'rome-vatican' }),
      stop('San Pietro Bazilikası', '13:30', 75, [41.9022, 12.4533]),
      stop("Castel Sant'Angelo", '16:30', 90, [41.9031, 12.4663]),
    ],
  ]),
  route('rome-trattoria-days', 'rome', 'food', [
    [
      stop("Campo de' Fiori", '09:30', 75, [41.8957, 12.472]),
      stop('Pantheon', '11:30', 45, [41.8986, 12.4768]),
      stop('Trastevere', '19:30', 180, [41.8872, 12.4656], {
        experienceId: 'rome-trastevere-evening',
      }),
    ],
    [
      stop('Testaccio', '10:30', 150, [41.8761, 12.475], { hasNote: true }),
      stop('Appia Yolu', '14:30', 120, [41.8521, 12.5209]),
      stop('Gianicolo Tepesi', '18:30', 60, [41.8917, 12.4611]),
    ],
  ]),
  route('rome-slow-romance', 'rome', 'romantic', [
    [
      stop('Borghese Galerisi', '10:00', 120, [41.9142, 12.4922], { hasNote: true }),
      stop('Villa Borghese', '12:30', 120, [41.9142, 12.4922]),
      stop('İspanyol Merdivenleri', '18:00', 60, [41.9061, 12.4828]),
    ],
    [
      stop('Trevi Çeşmesi', '07:30', 60, [41.9008, 12.4831], { experienceId: 'rome-trevi-walk' }),
      stop('Piazza Navona', '10:00', 75, [41.899, 12.4731]),
      stop('Gianicolo Tepesi', '18:30', 75, [41.8917, 12.4611]),
    ],
  ]),
  // Barselona
  route('barcelona-gaudi-days', 'barcelona', 'culture', [
    [
      stop('Sagrada Família', '09:00', 120, [41.4037, 2.1743], {
        experienceId: 'barcelona-sagrada-familia',
      }),
      stop('Casa Milà', '12:00', 75, [41.3953, 2.1617]),
      stop('Casa Batlló', '16:00', 75, [41.3916, 2.1649]),
    ],
    [
      stop('Park Güell', '09:30', 120, [41.4136, 2.1528], { experienceId: 'barcelona-park-guell' }),
      stop('Katalan Ulusal Sanat Müzesi', '14:00', 150, [41.3683, 2.1533]),
      stop('Montjuïc Kalesi', '17:30', 75, [41.3633, 2.1661]),
    ],
  ]),
  route('barcelona-beach-and-bay', 'barcelona', 'sea', [
    [
      stop('Barceloneta Plajı', '10:00', 180, [41.3784, 2.1925], {
        experienceId: 'barcelona-barceloneta',
      }),
      stop('Santa Maria del Mar', '15:00', 45, [41.3836, 2.1819]),
      stop('El Born', '20:00', 150, [41.3853, 2.1832], { experienceId: 'barcelona-tapas-night' }),
    ],
    [
      stop('Poblenou', '10:00', 180, [41.394, 2.2067], { hasNote: true }),
      stop('Gràcia', '16:00', 90, [41.403, 2.157]),
      stop('Carmel Bunkerleri', '19:00', 75, [41.4193, 2.1615]),
    ],
  ]),
  route('barcelona-tapas-and-nights', 'barcelona', 'nightlife', [
    [
      stop('La Boqueria', '11:00', 75, [41.3819, 2.1719]),
      stop('Barselona Katedrali', '13:00', 45, [41.3839, 2.1764]),
      stop('El Born', '20:30', 180, [41.3853, 2.1832], { experienceId: 'barcelona-tapas-night' }),
    ],
    [
      stop('Tibidabo', '11:00', 150, [41.4225, 2.1186]),
      stop('Gràcia', '18:30', 120, [41.403, 2.157]),
      stop('Poblenou', '22:00', 150, [41.394, 2.2067], { hasNote: true }),
    ],
  ]),
  // Paris
  route('paris-romantic-weekend', 'paris', 'romantic', [
    [
      stop('Sacré-Cœur', '09:00', 150, [48.8868, 2.343], { experienceId: 'paris-montmartre' }),
      stop('Lüksemburg Bahçesi', '14:00', 90, [48.8469, 2.3372]),
      stop('Eyfel Kulesi', '20:00', 120, [48.8582, 2.2945], {
        experienceId: 'paris-eiffel-sunset',
      }),
    ],
    [
      stop('Notre-Dame', '10:00', 75, [48.8531, 2.35]),
      stop('Tuileries Bahçesi', '14:00', 75, [48.8639, 2.3261]),
      stop('Pont Alexandre III', '19:00', 60, [48.8636, 2.3136]),
    ],
  ]),
  route('paris-museum-days', 'paris', 'culture', [
    [
      stop('Louvre Müzesi', '09:00', 210, [48.8611, 2.3358], { experienceId: 'paris-louvre' }),
      stop('Sainte-Chapelle', '14:00', 60, [48.8553, 2.345]),
      stop('Notre-Dame', '15:30', 60, [48.8531, 2.35]),
    ],
    [
      stop('Versay Sarayı', '09:30', 240, [48.8047, 2.1203], { hasNote: true }),
      stop('Orsay Müzesi', '17:00', 120, [48.86, 2.3265], { hasNote: true }),
    ],
  ]),
  route('paris-bakeries-and-markets', 'paris', 'food', [
    [
      stop('Marché des Enfants Rouges', '11:30', 120, [48.8628, 2.362], {
        experienceId: 'paris-marais-food',
      }),
      stop('Place des Vosges', '14:30', 60, [48.8556, 2.3656]),
      stop('Canal Saint-Martin', '18:30', 120, [48.8713, 2.3655]),
    ],
    [
      stop('Rue Mouffetard', '10:00', 90, [48.8419, 2.3497]),
      stop('Lüksemburg Bahçesi', '12:30', 90, [48.8469, 2.3372]),
      stop('Orsay Müzesi', '15:00', 150, [48.86, 2.3265]),
    ],
  ]),
  // Prag
  route('prague-storybook-days', 'prague', 'romantic', [
    [
      stop('Karl Köprüsü', '07:00', 75, [50.0864, 14.4119], {
        experienceId: 'prague-charles-bridge',
      }),
      stop('Kampa Adası', '10:00', 75, [50.0848, 14.408]),
      stop('Petřín Kulesi', '17:00', 90, [50.0835, 14.395]),
    ],
    [
      stop('Vyšehrad', '10:00', 120, [50.0642, 14.4194]),
      stop('Ulusal Tiyatro', '14:00', 45, [50.0811, 14.4136]),
      stop('Letná Parkı', '18:00', 90, [50.0963, 14.42]),
    ],
  ]),
  route('prague-castle-and-kings', 'prague', 'culture', [
    [
      stop('Prag Kalesi', '09:00', 180, [50.09, 14.4], { experienceId: 'prague-castle' }),
      stop('Strahov Manastırı', '13:00', 75, [50.086, 14.39]),
      stop('Astronomik Saat', '16:00', 90, [50.087, 14.4209], { experienceId: 'prague-old-town' }),
    ],
    [
      stop('Karlštejn Kalesi', '10:00', 150, [49.9394, 14.1881], { hasNote: true }),
      stop('Josefov', '16:00', 120, [50.0901, 14.418]),
    ],
  ]),
  route('prague-nights-out', 'prague', 'nightlife', [
    [
      stop('Eski Şehir Meydanı', '15:00', 90, [50.0875, 14.4214], {
        experienceId: 'prague-old-town',
      }),
      stop('Wenceslas Meydanı', '17:00', 45, [50.0814, 14.4275]),
      stop('Náplavka', '19:30', 180, [50.0713, 14.4143], {
        experienceId: 'prague-riverside-night',
      }),
    ],
    [
      stop('Letná Parkı', '16:00', 90, [50.0963, 14.42]),
      stop('Žižkov Televizyon Kulesi', '18:30', 60, [50.0808, 14.4514], { hasNote: true }),
    ],
  ]),
  // Ohri
  route('ohrid-lake-days', 'ohrid', 'sea', [
    [
      stop('Sveti Naum Manastırı', '10:00', 210, [40.9139, 20.7405], {
        experienceId: 'ohrid-saint-naum',
        hasNote: true,
      }),
      stop('Trpejca', '15:00', 120, [40.95, 20.7833]),
      stop('Ohri Limanı', '19:30', 90, [41.1118, 20.799]),
    ],
    [
      stop('Kemikler Koyu Müzesi', '10:00', 90, [40.9944, 20.7982]),
      stop('Kaneo Aziz Yuhanna Kilisesi', '18:30', 90, [41.1111, 20.7887], {
        experienceId: 'ohrid-kaneo',
      }),
    ],
  ]),
  route('ohrid-churches-and-bazaar', 'ohrid', 'culture', [
    [
      stop('Ayasofya Kilisesi', '09:30', 90, [41.1121, 20.7941], {
        experienceId: 'ohrid-old-town',
      }),
      stop('Ohri Antik Tiyatrosu', '11:30', 30, [41.1147, 20.7939]),
      stop('Samuil Kalesi', '17:00', 75, [41.1145, 20.7912]),
    ],
    [
      stop('Plaošnik', '09:30', 75, [41.1127, 20.7912]),
      stop('Ohri Çarşısı', '12:00', 120, [41.116, 20.8003]),
      stop('Kaneo Aziz Yuhanna Kilisesi', '18:30', 75, [41.1111, 20.7887], {
        experienceId: 'ohrid-kaneo',
      }),
    ],
  ]),
  route('ohrid-mountain-and-springs', 'ohrid', 'nature', [
    [
      stop('Galičica', '09:00', 300, [40.9332, 20.8206], { experienceId: 'ohrid-galicica-hike' }),
      stop('Ohri Limanı', '19:00', 90, [41.1118, 20.799]),
    ],
    [
      stop('Vevčani Pınarları', '10:00', 120, [41.2403, 20.5931]),
      stop('Struga', '14:00', 150, [41.1775, 20.6789]),
    ],
  ]),
  // Dubai
  route('dubai-skyline-days', 'dubai', 'city-discovery', [
    [
      stop('Gelecek Müzesi', '10:00', 150, [25.2191, 55.2821], { hasNote: true }),
      stop('Dubai Mall', '14:00', 120, [25.1975, 55.2792]),
      stop('Burj Khalifa', '17:00', 120, [25.1972, 55.2742], {
        experienceId: 'dubai-burj-khalifa',
      }),
    ],
    [
      stop('Dubai Çerçevesi', '10:00', 75, [25.2355, 55.3003]),
      stop('Dubai Marina', '17:00', 150, [25.0814, 55.1441]),
    ],
  ]),
  route('dubai-sun-and-sea', 'dubai', 'sea', [
    [
      stop('Kite Plajı', '09:00', 210, [25.164, 55.207], { experienceId: 'dubai-beach-day' }),
      stop('Jumeirah Camii', '14:00', 60, [25.234, 55.2655]),
      stop('Burj Al Arab', '17:00', 60, [25.1414, 55.1853]),
    ],
    [
      stop('Palm Jumeirah', '10:00', 210, [25.1181, 55.1333]),
      stop('Dubai Marina', '18:00', 120, [25.0814, 55.1441]),
    ],
  ]),
  route('dubai-desert-and-souks', 'dubai', 'adventure', [
    [
      stop('Al Fahidi Mahallesi', '09:30', 90, [25.2642, 55.3002]),
      stop('Dubai Creek', '11:30', 30, [25.2648, 55.296]),
      stop('Baharat Çarşısı', '12:15', 90, [25.2675, 55.297], { experienceId: 'dubai-old-souks' }),
      stop('Altın Çarşısı', '14:00', 60, [25.2717, 55.2986]),
    ],
    [
      stop('Ras Al Khor', '08:30', 75, [25.193, 55.326], { hasNote: true }),
      stop('Dubai Çöl Koruma Alanı', '15:00', 360, [24.827, 55.641], {
        experienceId: 'dubai-desert-safari',
      }),
    ],
  ]),
  // Petra
  route('petra-rose-city', 'petra', 'culture', [
    [
      stop('Siq Geçidi', '07:00', 45, [30.3222, 35.4517]),
      stop('Hazine (El Hazne)', '08:00', 75, [30.3221, 35.4515], {
        experienceId: 'petra-treasury',
      }),
      stop('Kral Mezarları', '10:30', 90, [30.3243, 35.449]),
      stop('Büyük Tapınak', '13:00', 60, [30.3288, 35.4423]),
    ],
    [
      stop('Küçük Petra', '09:00', 90, [30.3741, 35.448], { experienceId: 'petra-little-petra' }),
      stop('Şobak Kalesi', '13:00', 90, [30.5311, 35.5608], { hasNote: true }),
    ],
  ]),
  route('petra-high-trails', 'petra', 'adventure', [
    [
      stop('Hazine (El Hazne)', '07:30', 45, [30.3221, 35.4515], {
        experienceId: 'petra-treasury',
      }),
      stop('Kasr el-Bint', '10:30', 30, [30.3295, 35.4401]),
      stop('Manastır (Ad Deir)', '13:00', 180, [30.3378, 35.4311], {
        experienceId: 'petra-monastery',
      }),
    ],
    [
      stop('Kurban Yüksekliği', '08:00', 150, [30.3195, 35.4465], { hasNote: true }),
      stop('Petra Tiyatrosu', '11:30', 30, [30.3203, 35.4481]),
      stop('Vadi Musa', '18:00', 120, [30.32, 35.4783]),
    ],
  ]),
  route('petra-desert-nights', 'petra', 'nature', [
    [
      stop('Vadi Rum Köyü', '10:00', 240, [29.5764, 35.42], { experienceId: 'petra-wadi-rum' }),
      stop('Khazali Kanyonu', '15:00', 60, [29.518, 35.4235]),
    ],
    [
      stop('Dana Doğa Koruma Alanı', '11:00', 240, [30.6875, 35.5725], { hasNote: true }),
      stop('Vadi Musa', '19:00', 90, [30.32, 35.4783]),
    ],
  ]),
  // Marakeş
  route('marrakech-red-city', 'marrakech', 'culture', [
    [
      stop('Bahia Sarayı', '09:00', 90, [31.6216, -7.9822], { hasNote: true }),
      stop('Saadi Mezarları', '11:00', 60, [31.6173, -7.9887]),
      stop('El Badi Sarayı', '12:30', 75, [31.6183, -7.9858]),
    ],
    [
      stop('Bin Yusuf Medresesi', '09:30', 75, [31.6319, -7.9862]),
      stop('Le Jardin Secret', '11:30', 75, [31.631, -7.989]),
      stop('Kutubiye Camii', '17:30', 45, [31.6241, -7.9935]),
    ],
  ]),
  route('marrakech-souks-and-spice', 'marrakech', 'shopping', [
    [
      stop('Semmarine Çarşısı', '10:00', 180, [31.629, -7.988], {
        experienceId: 'marrakech-souks',
      }),
      stop('Mellah', '15:00', 75, [31.6205, -7.982]),
      stop('Cemaa el-Fna', '18:30', 150, [31.6258, -7.9894], { experienceId: 'marrakech-jemaa' }),
    ],
    [
      stop('Majorelle Bahçesi', '08:30', 90, [31.6428, -8.0031], {
        experienceId: 'marrakech-majorelle',
      }),
      stop('Gueliz', '11:00', 150, [31.636, -8.011]),
      stop('Menara Bahçeleri', '17:00', 75, [31.6133, -8.0217]),
    ],
  ]),
  route('marrakech-atlas-and-desert', 'marrakech', 'adventure', [
    [stop('İmlil', '09:30', 300, [31.137, -7.919], { experienceId: 'marrakech-atlas-day' })],
    [
      stop('Ourika Vadisi (Setti Fatma)', '09:00', 210, [31.2256, -7.6758], { hasNote: true }),
      stop('Agafay Çölü', '17:00', 180, [31.435, -8.23]),
    ],
  ]),
  // Kahire
  route('cairo-pharaohs', 'cairo', 'culture', [
    [
      stop('Keops Piramidi', '08:00', 150, [29.9792, 31.1342], { experienceId: 'cairo-pyramids' }),
      stop('Büyük Sfenks', '10:45', 45, [29.9753, 31.1376]),
      stop('Büyük Mısır Müzesi', '13:00', 210, [29.995, 31.1193], {
        experienceId: 'cairo-grand-museum',
      }),
    ],
    [
      stop('Sakkara', '09:00', 150, [29.8711, 31.2164], { hasNote: true }),
      stop('Dahşur', '12:30', 90, [29.8064, 31.2081]),
      stop('Nil Kordonu', '17:00', 75, [30.044, 31.229], { experienceId: 'cairo-nile-felucca' }),
    ],
  ]),
  route('cairo-old-bazaars', 'cairo', 'local-life', [
    [
      stop('El-Ezher Camii', '10:00', 60, [30.0457, 31.2627]),
      stop('Muizz Caddesi', '11:30', 90, [30.0467, 31.26]),
      stop('Han el-Halili', '17:00', 150, [30.0475, 31.2622], {
        experienceId: 'cairo-khan-el-khalili',
      }),
    ],
    [
      stop('Asma Kilise', '10:00', 75, [30.0054, 31.2301]),
      stop('Tolunoğlu Camii', '12:30', 60, [30.0289, 31.2494]),
      stop('El-Ezher Parkı', '17:00', 90, [30.0401, 31.2641]),
    ],
  ]),
  route('cairo-skyline', 'cairo', 'city-discovery', [
    [
      stop('Kahire Kalesi', '09:30', 120, [30.0294, 31.2614]),
      stop('Mısır Müzesi (Tahrir)', '13:00', 150, [30.0478, 31.2333]),
    ],
    [
      stop('Zamalek', '11:00', 150, [30.0667, 31.2167]),
      stop('Kahire Kulesi', '16:00', 60, [30.0458, 31.2244], { hasNote: true }),
      stop('Nil Kordonu', '18:00', 75, [30.044, 31.229], { experienceId: 'cairo-nile-felucca' }),
    ],
  ]),
  // Cape Town
  route('cape-town-mountain-and-city', 'cape-town', 'adventure', [
    [
      stop('Masa Dağı', '08:30', 210, [-33.9622, 18.4099], {
        experienceId: 'cape-town-table-mountain',
      }),
      stop('Camps Bay', '14:00', 120, [-33.95, 18.3833]),
      stop('Signal Hill', '18:30', 75, [-33.9178, 18.4028]),
    ],
    [
      stop("Lion's Head", '07:00', 150, [-33.9347, 18.3892], { hasNote: true }),
      stop('Robben Adası', '12:00', 210, [-33.805, 18.37], { hasNote: true }),
      stop('V&A Waterfront', '17:00', 120, [-33.9031, 18.4228]),
    ],
  ]),
  route('cape-town-cape-peninsula', 'cape-town', 'nature', [
    [
      stop("Chapman's Peak", '08:30', 45, [-34.0872, 18.3606]),
      stop('Cape Point', '10:30', 90, [-34.3572, 18.4975]),
      stop('Ümit Burnu', '12:30', 60, [-34.3581, 18.4756]),
      stop('Boulders Plajı', '15:00', 90, [-34.197, 18.451], {
        experienceId: 'cape-town-penguins',
      }),
    ],
    [
      stop('Kirstenbosch Botanik Bahçesi', '09:30', 150, [-33.9875, 18.4325]),
      stop('Muizenberg', '14:00', 150, [-34.1056, 18.4681]),
    ],
  ]),
  route('cape-town-flavours', 'cape-town', 'food', [
    [
      stop('Stellenbosch', '10:00', 210, [-33.9367, 18.8614], {
        experienceId: 'cape-town-winelands',
      }),
      stop('Franschhoek', '15:00', 150, [-33.9167, 19.1333]),
    ],
    [
      stop('Bo-Kaap', '10:00', 120, [-33.9208, 18.4153], { experienceId: 'cape-town-bo-kaap' }),
      stop('Groot Constantia', '14:00', 120, [-34.0311, 18.4189]),
      stop('Long Street', '19:30', 120, [-33.9235, 18.418], { hasNote: true }),
    ],
  ]),
  // Tokyo
  route('tokyo-old-and-new', 'tokyo', 'city-discovery', [
    [
      stop('Sensō-ji Tapınağı', '08:30', 120, [35.7147, 139.7968], {
        experienceId: 'tokyo-sensoji',
      }),
      stop('Ueno Parkı', '11:30', 120, [35.7122, 139.7711]),
      stop('Tokyo Skytree', '17:00', 90, [35.7101, 139.8107]),
    ],
    [
      stop('Meiji Tapınağı', '09:00', 90, [35.6761, 139.6992], {
        experienceId: 'tokyo-meiji-shrine',
      }),
      stop('Harajuku', '11:00', 120, [35.6685, 139.7054]),
      stop('Shibuya Kavşağı', '18:30', 150, [35.6595, 139.7006], {
        experienceId: 'tokyo-shibuya-night',
      }),
    ],
  ]),
  route('tokyo-eats', 'tokyo', 'food', [
    [
      stop('Tsukiji Dış Pazarı', '08:30', 120, [35.6655, 139.7707], {
        experienceId: 'tokyo-tsukiji-breakfast',
      }),
      stop('Ginza', '12:00', 120, [35.6712, 139.765]),
      stop('Golden Gai', '20:00', 120, [35.6939, 139.7047], { hasNote: true }),
    ],
    [
      stop('Yanaka Ginza', '11:00', 120, [35.7277, 139.7653]),
      stop('Akihabara', '14:30', 120, [35.6983, 139.7731]),
      stop('Shimokitazawa', '19:00', 150, [35.6616, 139.6666]),
    ],
  ]),
  route('tokyo-green-escapes', 'tokyo', 'nature', [
    [
      stop('Kamakura (Büyük Buda)', '10:00', 90, [35.3169, 139.5357], { hasNote: true }),
      stop('Enoshima', '13:30', 180, [35.2997, 139.4803]),
    ],
    [
      stop('Takao Dağı', '09:00', 240, [35.6253, 139.2436], { hasNote: true }),
      stop('Shinjuku Gyoen', '15:00', 90, [35.685, 139.71]),
    ],
  ]),
  // Bangkok
  route('bangkok-golden-temples', 'bangkok', 'culture', [
    [
      stop('Büyük Saray', '08:30', 150, [13.7501, 100.492], {
        experienceId: 'bangkok-grand-palace',
      }),
      stop('Wat Pho', '11:30', 120, [13.7464, 100.4936], { experienceId: 'bangkok-massage' }),
      stop('Wat Arun', '17:00', 90, [13.7436, 100.4889], { experienceId: 'bangkok-wat-arun' }),
    ],
    [stop('Ayutthaya', '10:00', 300, [14.35, 100.5833], { hasNote: true })],
  ]),
  route('bangkok-street-kitchen', 'bangkok', 'food', [
    [
      stop('Chatuchak Pazarı', '09:30', 180, [13.8008, 100.5514], { hasNote: true }),
      stop('Yaowarat (Çin Mahallesi)', '18:30', 180, [13.7411, 100.5083], {
        experienceId: 'bangkok-street-food',
      }),
    ],
    [
      stop('Damnoen Saduak Yüzen Pazarı', '08:00', 150, [13.5193, 99.9592], { hasNote: true }),
      stop('Iconsiam', '17:00', 120, [13.7267, 100.5105]),
    ],
  ]),
  route('bangkok-after-dark', 'bangkok', 'nightlife', [
    [
      stop('Bangkok Ulusal Müzesi', '14:00', 120, [13.7575, 100.4922]),
      stop('Wat Saket', '17:00', 75, [13.7539, 100.5083]),
      stop('Khao San Yolu', '20:00', 150, [13.7589, 100.4972]),
    ],
    [
      stop('Jim Thompson Evi', '14:00', 75, [13.7492, 100.5283]),
      stop('Lumphini Parkı', '17:00', 75, [13.7306, 100.5417]),
      stop('Thonglor', '20:30', 180, [13.7242, 100.5786]),
    ],
  ]),
  // Bali
  route('bali-ubud-retreat', 'bali', 'wellness', [
    [
      stop('Jatiluwih Pirinç Terasları', '08:00', 120, [-8.37, 115.131], {
        experienceId: 'bali-rice-terraces',
      }),
      stop('Tirta Empul', '12:00', 90, [-8.4164, 115.3147], { experienceId: 'bali-tirta-empul' }),
      stop('Campuhan Sırtı', '17:00', 75, [-8.503, 115.255]),
    ],
    [
      stop('Kutsal Maymun Ormanı', '09:00', 90, [-8.5188, 115.2584]),
      stop('Goa Gajah', '11:30', 60, [-8.5234, 115.2864]),
      stop('Ubud Sarayı', '19:00', 90, [-8.5068, 115.2626], { hasNote: true }),
    ],
  ]),
  route('bali-ocean-days', 'bali', 'sea', [
    [
      stop('Padang Padang Plajı', '10:00', 210, [-8.8111, 115.1012]),
      stop('Uluwatu Tapınağı', '17:00', 150, [-8.8289, 115.0853], {
        experienceId: 'bali-uluwatu-sunset',
      }),
    ],
    [
      stop('Sanur Plajı', '07:30', 180, [-8.684, 115.264]),
      stop('Canggu', '13:00', 120, [-8.6399, 115.1436]),
      stop('Tanah Lot', '17:00', 90, [-8.6211, 115.0872], { hasNote: true }),
    ],
  ]),
  route('bali-volcano-and-temples', 'bali', 'adventure', [
    [
      stop('Batur Dağı', '04:00', 300, [-8.2389, 115.3775], { experienceId: 'bali-batur-sunrise' }),
      stop('Gunung Kawi', '14:00', 90, [-8.4234, 115.3123]),
    ],
    [
      stop('Besakih Tapınağı', '09:00', 120, [-8.3744, 115.4509]),
      stop('Ulun Danu Beratan Tapınağı', '15:00', 90, [-8.2753, 115.1664]),
    ],
  ]),
  // New York
  route('new-york-icons', 'new-york', 'city-discovery', [
    [
      stop('Özgürlük Heykeli', '09:00', 210, [40.6892, -74.0444], { hasNote: true }),
      stop('11 Eylül Anıtı', '14:00', 120, [40.7117, -74.0136]),
      stop('Brooklyn Köprüsü', '17:30', 90, [40.7057, -73.9964], {
        experienceId: 'new-york-brooklyn-bridge',
      }),
    ],
    [
      stop('Central Park', '09:00', 150, [40.7822, -73.9653], {
        experienceId: 'new-york-central-park',
      }),
      stop('Empire State Binası', '16:00', 90, [40.7483, -73.9856]),
      stop('Times Meydanı', '19:00', 210, [40.7575, -73.9858], {
        experienceId: 'new-york-broadway-night',
      }),
    ],
  ]),
  route('new-york-art-days', 'new-york', 'culture', [
    [
      stop('Metropolitan Müzesi', '10:00', 210, [40.7794, -73.9631], {
        experienceId: 'new-york-met-museum',
      }),
      stop('Harlem', '16:00', 150, [40.809, -73.948]),
    ],
    [
      stop('MoMA', '10:30', 150, [40.7617, -73.9775]),
      stop('High Line', '15:00', 75, [40.7412, -74.008]),
      stop('Greenwich Village', '18:30', 150, [40.7336, -74.0028]),
    ],
  ]),
  route('new-york-food-crawl', 'new-york', 'food', [
    [
      stop("Katz's Delicatessen", '11:00', 75, [40.7223, -73.9874]),
      stop('SoHo', '13:00', 120, [40.7242, -74.0011]),
      stop('Chelsea Market', '17:00', 90, [40.7425, -74.0061]),
    ],
    [
      stop('Dumbo', '10:00', 120, [40.703, -73.99]),
      stop('Coney Island', '13:00', 180, [40.575, -73.9825], { hasNote: true }),
      stop('Williamsburg', '19:00', 150, [40.71, -73.96]),
    ],
  ]),
  // Meksiko
  route('mexico-city-aztec-roots', 'mexico-city', 'culture', [
    [
      stop('Templo Mayor', '09:30', 120, [19.4333, -99.1328]),
      stop('Zócalo', '12:00', 60, [19.4328, -99.1331]),
      stop('Bellas Artes Sarayı', '15:00', 90, [19.4353, -99.1414]),
    ],
    [
      stop('Teotihuacan', '09:00', 240, [19.6925, -98.8439], {
        experienceId: 'mexico-city-teotihuacan',
      }),
      stop('Guadalupe Bazilikası', '15:30', 75, [19.484, -99.117]),
    ],
  ]),
  route('mexico-city-taco-trail', 'mexico-city', 'food', [
    [
      stop('San Juan Pazarı', '11:00', 90, [19.43, -99.145]),
      stop('Torre Latinoamericana', '16:30', 60, [19.4339, -99.1406]),
      stop('Roma Norte', '19:30', 150, [19.418, -99.162], {
        experienceId: 'mexico-city-taco-crawl',
      }),
    ],
    [
      stop('Condesa', '10:30', 120, [19.4115, -99.1735]),
      stop('Chapultepec Kalesi', '14:00', 120, [19.4206, -99.1817]),
      stop('Garibaldi Meydanı', '20:00', 120, [19.441, -99.139], { hasNote: true }),
    ],
  ]),
  route('mexico-city-coyoacan-canals', 'mexico-city', 'local-life', [
    [
      stop('Frida Kahlo Müzesi', '10:00', 90, [19.3551, -99.1625], {
        experienceId: 'mexico-city-frida',
      }),
      stop('Coyoacán', '12:00', 150, [19.35, -99.1622]),
      stop('UNAM Kampüsü', '16:00', 90, [19.3334, -99.1873]),
    ],
    [
      stop('Xochimilco', '10:00', 180, [19.2521, -99.0934], {
        experienceId: 'mexico-city-xochimilco',
      }),
      stop('Ulusal Antropoloji Müzesi', '15:30', 150, [19.4261, -99.1861]),
    ],
  ]),
  // Rio de Janeiro
  route('rio-beach-life', 'rio', 'sea', [
    [
      stop('Ipanema Plajı', '10:00', 210, [-22.9868, -43.205], {
        experienceId: 'rio-ipanema-beach',
      }),
      stop('Rodrigo de Freitas Lagünü', '15:00', 75, [-22.9711, -43.2117]),
      stop('Arpoador', '17:30', 60, [-22.989, -43.192]),
    ],
    [
      stop('Copacabana Plajı', '09:00', 180, [-22.9757, -43.1866]),
      stop('Şeker Dağı', '16:00', 150, [-22.9494, -43.1567], { experienceId: 'rio-sugarloaf' }),
    ],
  ]),
  route('rio-peaks-and-forest', 'rio', 'nature', [
    [
      stop('Kurtarıcı İsa Heykeli', '08:30', 150, [-22.9519, -43.2106], {
        experienceId: 'rio-christ',
      }),
      stop('Parque Lage', '12:00', 75, [-22.9606, -43.212]),
      stop('Botanik Bahçesi', '14:00', 120, [-22.9675, -43.2239]),
    ],
    [
      stop('Tijuca Ormanı', '09:00', 210, [-22.9594, -43.2778], { hasNote: true }),
      stop('Dois Irmãos Tepesi', '15:00', 150, [-22.9949, -43.2489]),
    ],
  ]),
  route('rio-samba-and-steps', 'rio', 'nightlife', [
    [
      stop('Santa Teresa', '14:00', 120, [-22.9175, -43.1881]),
      stop('Selarón Merdivenleri', '16:30', 45, [-22.9143, -43.179]),
      stop('Lapa Kemerleri', '21:30', 180, [-22.9126, -43.1799], {
        experienceId: 'rio-lapa-samba',
      }),
    ],
    [
      stop('Confeitaria Colombo', '10:00', 60, [-22.9052, -43.1787]),
      stop('Yarının Müzesi', '12:00', 120, [-22.8941, -43.1794]),
      stop('Maracanã Stadyumu', '16:00', 120, [-22.9122, -43.2303], { hasNote: true }),
    ],
  ]),
  // Cusco
  route('cusco-inca-heart', 'cusco', 'culture', [
    [
      stop('Plaza de Armas', '09:30', 60, [-13.5168, -71.9788]),
      stop('Cusco Katedrali', '10:45', 60, [-13.5163, -71.9781]),
      stop('Qorikancha', '14:00', 90, [-13.52, -71.9756]),
      stop('San Blas', '16:30', 120, [-13.515, -71.975], { experienceId: 'cusco-san-blas' }),
    ],
    [
      stop('Machu Picchu', '09:00', 240, [-13.1633, -72.5456], {
        experienceId: 'cusco-machu-picchu',
        hasNote: true,
      }),
    ],
  ]),
  route('cusco-valley-days', 'cusco', 'nature', [
    [
      stop('Pisac', '09:00', 150, [-13.4242, -71.8578]),
      stop('Ollantaytambo', '14:00', 150, [-13.2581, -72.2633], {
        experienceId: 'cusco-sacred-valley',
      }),
    ],
    [
      stop('Chinchero', '09:00', 90, [-13.392, -72.048]),
      stop('Moray', '11:30', 75, [-13.3292, -72.1956]),
      stop('Maras Tuz Terasları', '13:30', 75, [-13.3036, -72.1552]),
    ],
  ]),
  route('cusco-high-andes', 'cusco', 'adventure', [
    [
      stop('San Pedro Pazarı', '09:30', 75, [-13.5213, -71.9826]),
      stop('Tambomachay', '12:00', 45, [-13.4808, -71.9647]),
      stop('Sacsayhuamán', '13:30', 120, [-13.5078, -71.9822]),
    ],
    [
      stop('Vinicunca (Gökkuşağı Dağı)', '09:00', 240, [-13.8702, -71.303], {
        experienceId: 'cusco-rainbow-mountain',
        hasNote: true,
      }),
    ],
    [stop('Humantay Gölü', '09:30', 210, [-13.3795, -72.5847])],
  ]),
  // Sidney
  route('sydney-harbour-days', 'sydney', 'city-discovery', [
    [
      stop('Sidney Opera Binası', '10:00', 120, [-33.8568, 151.2151], {
        experienceId: 'sydney-opera-house',
      }),
      stop('Kraliyet Botanik Bahçesi', '13:00', 90, [-33.8639, 151.2169]),
      stop('Liman Köprüsü', '16:30', 75, [-33.8522, 151.2106], { hasNote: true }),
    ],
    [
      stop('The Rocks', '10:00', 120, [-33.8599, 151.209]),
      stop('Yeni Güney Galler Sanat Galerisi', '13:30', 120, [-33.8686, 151.2172]),
      stop('Darling Harbour', '18:30', 120, [-33.8723, 151.199]),
    ],
  ]),
  route('sydney-ocean-days', 'sydney', 'sea', [
    [
      stop('Bondi Plajı', '08:30', 120, [-33.8911, 151.2742], {
        experienceId: 'sydney-bondi-coogee',
      }),
      stop('Bronte', '11:00', 75, [-33.9035, 151.268]),
      stop('Coogee', '13:00', 120, [-33.9206, 151.2576]),
    ],
    [
      stop('Manly Plajı', '10:00', 210, [-33.7897, 151.2878], {
        experienceId: 'sydney-manly-ferry',
      }),
      stop('Watsons Bay', '16:00', 120, [-33.844, 151.282]),
    ],
  ]),
  route('sydney-wild-side', 'sydney', 'nature', [
    [
      stop('Three Sisters (Katoomba)', '10:00', 210, [-33.7354, 150.315], {
        experienceId: 'sydney-blue-mountains',
      }),
      stop('Wentworth Şelaleleri', '14:30', 120, [-33.7281, 150.3742]),
    ],
    [
      stop('Taronga Hayvanat Bahçesi', '09:30', 210, [-33.8433, 151.2411], { hasNote: true }),
      stop('Sidney Balık Pazarı', '14:30', 75, [-33.8727, 151.1922]),
      stop('Surry Hills', '18:30', 150, [-33.8861, 151.2111]),
    ],
  ]),
  // Queenstown
  route('queenstown-adrenaline', 'queenstown', 'adventure', [
    [
      stop('Kawarau Köprüsü', '10:00', 120, [-45.009, 168.899], {
        experienceId: 'queenstown-bungy',
      }),
      stop('Shotover Nehri', '14:00', 90, [-44.9871, 168.6714], { hasNote: true }),
      stop("Bob's Peak", '17:30', 120, [-45.023, 168.647], { experienceId: 'queenstown-gondola' }),
    ],
    [
      stop('Ben Lomond Yolu', '08:30', 360, [-45.01, 168.617], { hasNote: true }),
      stop('Wakatipu Gölü', '18:00', 60, [-45.034, 168.659]),
    ],
  ]),
  route('queenstown-lakes-and-peaks', 'queenstown', 'nature', [
    [
      stop('Glenorchy', '10:00', 120, [-44.8503, 168.3883], {
        experienceId: 'queenstown-glenorchy',
      }),
      stop('Routeburn Yolu Başlangıcı', '13:30', 180, [-44.718, 168.274]),
    ],
    [
      stop('Hayes Gölü', '09:00', 60, [-44.9833, 168.8]),
      stop('Wanaka Gölü', '12:00', 210, [-44.5, 169.1333], { hasNote: true }),
    ],
  ]),
  route('queenstown-slow-and-sweet', 'queenstown', 'romantic', [
    [
      stop('Gibbston Vadisi', '11:00', 210, [-45.0123, 168.9152], {
        experienceId: 'queenstown-wine-valley',
      }),
      stop('Arrowtown', '16:00', 120, [-44.9425, 168.8358]),
    ],
    [
      stop('Queenstown Bahçeleri', '09:30', 75, [-45.037, 168.661]),
      stop('Walter Peak', '12:00', 210, [-45.1282, 168.5617]),
      stop("Bob's Peak", '18:00', 90, [-45.023, 168.647], { experienceId: 'queenstown-gondola' }),
    ],
  ]),
  // Positano
  route('positano-cliffs-and-romance', 'positano', 'romantic', [
    [
      stop('Santa Maria Assunta Kilisesi', '10:00', 45, [40.6283, 14.487]),
      stop('Spiaggia Grande', '11:00', 210, [40.6276, 14.4877], {
        experienceId: 'positano-spiaggia-grande',
      }),
      stop('Fornillo Plajı', '18:00', 90, [40.626, 14.4808]),
    ],
    [
      stop('Villa Rufolo, Ravello', '10:00', 120, [40.6442, 14.6108], {
        experienceId: 'positano-ravello',
        hasNote: true,
      }),
      stop('Villa Cimbrone, Ravello', '12:30', 75, [40.6444, 14.6111]),
      stop('Amalfi Katedrali', '16:30', 60, [40.6344, 14.6031]),
    ],
  ]),
  route('positano-boats-and-beaches', 'positano', 'sea', [
    [stop('Capri', '09:30', 420, [40.55, 14.2333], { experienceId: 'positano-boat-day' })],
    [
      stop('Fornillo Plajı', '09:30', 180, [40.626, 14.4808]),
      stop('Fiordo di Furore', '14:00', 75, [40.6146, 14.5549]),
      stop('Praiano', '18:00', 120, [40.6111, 14.5313]),
    ],
  ]),
  route('positano-trails-and-ruins', 'positano', 'adventure', [
    [
      stop('Tanrıların Yolu (Bomerano)', '08:30', 210, [40.6297, 14.5384], {
        experienceId: 'positano-path-of-gods',
      }),
      stop('Nocelle', '12:30', 75, [40.6287, 14.5037]),
      stop('Spiaggia Grande', '16:00', 120, [40.6276, 14.4877], {
        experienceId: 'positano-spiaggia-grande',
      }),
    ],
    [
      stop('Pompeii', '09:00', 210, [40.75, 14.4861], { hasNote: true }),
      stop('Sorrento', '15:00', 150, [40.6249, 14.3748]),
    ],
  ]),
  // Hallstatt
  route('hallstatt-postcard-days', 'hallstatt', 'romantic', [
    [
      stop('Klasik manzara noktası', '07:30', 90, [47.5634, 13.6491], {
        experienceId: 'hallstatt-village-walk',
      }),
      stop('Hallstatt Meydanı', '10:00', 60, [47.5624, 13.649]),
      stop('Hallstatt Gölü', '16:00', 90, [47.5786, 13.6606], {
        experienceId: 'hallstatt-lake-boat',
      }),
    ],
    [
      stop('St. Wolfgang', '10:00', 150, [47.7383, 13.4481]),
      stop('Bad Ischl', '14:30', 120, [47.7203, 13.6333], { hasNote: true }),
    ],
  ]),
  route('hallstatt-peaks-and-caves', 'hallstatt', 'nature', [
    [
      stop('Dachstein Buz Mağarası', '09:30', 90, [47.5349, 13.7187], { hasNote: true }),
      stop('5fingers', '12:00', 150, [47.5268, 13.6917], {
        experienceId: 'hallstatt-five-fingers',
      }),
    ],
    [
      stop('Gosau Gölü', '09:30', 180, [47.5277, 13.5081]),
      stop('Waldbachstrub Şelalesi', '15:00', 90, [47.5498, 13.6153]),
    ],
  ]),
  route('hallstatt-salt-and-salzburg', 'hallstatt', 'culture', [
    [
      stop('Hallstatt Tuz Madeni', '09:30', 180, [47.562, 13.6393], {
        experienceId: 'hallstatt-salt-mine',
      }),
      stop('Skywalk Hallstatt', '13:00', 45, [47.5612, 13.6435]),
      stop('Kemik Evi (Beinhaus)', '15:30', 30, [47.5636, 13.6487]),
    ],
    [stop('Salzburg', '10:30', 300, [47.8, 13.045], { hasNote: true })],
  ]),
  // Viyana
  route('vienna-imperial-days', 'vienna', 'culture', [
    [
      stop('Schönbrunn Sarayı', '09:00', 210, [48.1845, 16.3119], {
        experienceId: 'vienna-schonbrunn',
      }),
      stop('Hofburg', '14:30', 120, [48.2064, 16.3653]),
      stop('Viyana Devlet Operası', '19:00', 180, [48.2033, 16.3692], {
        experienceId: 'vienna-opera-night',
      }),
    ],
    [
      stop('Sanat Tarihi Müzesi', '10:00', 180, [48.2039, 16.3616], { hasNote: true }),
      stop('Aziz Stephan Katedrali', '15:00', 60, [48.2085, 16.373]),
    ],
  ]),
  route('vienna-cafes-and-markets', 'vienna', 'food', [
    [
      stop('Naschmarkt', '10:30', 120, [48.1989, 16.3636], { hasNote: true }),
      stop('Karlskirche', '13:00', 45, [48.1983, 16.3719]),
      stop('Café Central', '15:00', 90, [48.2103, 16.3653], { experienceId: 'vienna-coffeehouse' }),
    ],
    [
      stop('Kahlenberg', '15:00', 90, [48.2833, 16.3333]),
      stop('Grinzing', '18:00', 180, [48.2563, 16.3406]),
    ],
  ]),
  route('vienna-waltz-for-two', 'vienna', 'romantic', [
    [
      stop('Belvedere Sarayı', '10:00', 150, [48.1942, 16.3803], { experienceId: 'vienna-klimt' }),
      stop('Volksgarten', '14:00', 60, [48.2081, 16.3611]),
      stop('Tuna Kanalı (Schwedenplatz)', '19:00', 120, [48.2117, 16.3787]),
    ],
    [
      stop('Hundertwasser Evi', '11:00', 45, [48.2072, 16.3942]),
      stop('MuseumsQuartier', '14:00', 120, [48.2033, 16.3589]),
      stop('Prater Dönme Dolabı', '18:30', 90, [48.2167, 16.3959]),
    ],
  ]),
  // Venedik
  route('venice-canals-for-two', 'venice', 'romantic', [
    [
      stop('Accademia Köprüsü', '10:00', 45, [45.4316, 12.329]),
      stop('Santa Maria della Salute', '11:30', 60, [45.4308, 12.3344]),
      stop('Büyük Kanal', '17:30', 60, [45.4378, 12.3356], { experienceId: 'venice-gondola' }),
    ],
    [
      stop('San Giorgio Maggiore', '10:00', 90, [45.4293, 12.3433], { hasNote: true }),
      stop('Lido', '14:00', 180, [45.4006, 12.3606]),
    ],
  ]),
  route('venice-doges-and-art', 'venice', 'culture', [
    [
      stop('San Marco Bazilikası', '09:30', 90, [45.4344, 12.3397], {
        experienceId: 'venice-san-marco',
      }),
      stop('Dükler Sarayı', '11:30', 150, [45.4337, 12.3405]),
      stop('Ahlar Köprüsü', '14:30', 20, [45.4341, 12.3409]),
      stop('San Marco Meydanı', '17:00', 60, [45.4339, 12.3381]),
    ],
    [
      stop('Peggy Guggenheim Koleksiyonu', '10:00', 120, [45.4306, 12.3311], { hasNote: true }),
      stop('Libreria Acqua Alta', '14:00', 45, [45.4381, 12.3423]),
    ],
  ]),
  route('venice-islands-and-bacari', 'venice', 'local-life', [
    [
      stop('Murano', '09:30', 120, [45.4575, 12.3536]),
      stop('Burano', '12:30', 180, [45.486, 12.417], { experienceId: 'venice-burano' }),
      stop('Torcello', '16:00', 75, [45.4966, 12.4173]),
    ],
    [
      stop('Rialto Pazarı', '09:30', 75, [45.4396, 12.3345]),
      stop('Rialto Köprüsü', '11:00', 30, [45.438, 12.336]),
      stop('Cannaregio', '18:00', 150, [45.4438, 12.327], { experienceId: 'venice-bacari' }),
    ],
  ]),
  // Santorini
  route('santorini-caldera-romance', 'santorini', 'romantic', [
    [
      stop('Oia', '10:00', 150, [36.4667, 25.3667], { experienceId: 'santorini-oia-sunset' }),
      stop('Ammoudi Koyu', '14:00', 120, [36.4604, 25.3711]),
      stop('Oia Kalesi', '19:00', 90, [36.4602, 25.3732]),
    ],
    [
      stop('Pyrgos', '11:00', 90, [36.3826, 25.4502]),
      stop('Santo Şaraphanesi', '17:30', 120, [36.3876, 25.4365], { hasNote: true }),
    ],
  ]),
  route('santorini-beaches-and-boats', 'santorini', 'sea', [
    [
      stop('Nea Kameni', '10:30', 240, [36.4, 25.4], { experienceId: 'santorini-volcano-boat' }),
      stop('Fira', '17:00', 120, [36.42, 25.4317]),
    ],
    [
      stop('Kızıl Plaj', '09:30', 60, [36.3488, 25.3941], { hasNote: true }),
      stop('Perissa Plajı', '11:30', 240, [36.3569, 25.4739]),
      stop('Akrotiri Feneri', '18:30', 75, [36.3577, 25.3571]),
    ],
  ]),
  route('santorini-ancient-island', 'santorini', 'culture', [
    [
      stop('Akrotiri', '09:00', 120, [36.3514, 25.4036], { experienceId: 'santorini-akrotiri' }),
      stop('Antik Thera', '12:00', 90, [36.3646, 25.4779], { hasNote: true }),
      stop('Kamari Plajı', '14:30', 150, [36.3762, 25.4806]),
    ],
    [
      stop('Imerovigli', '08:00', 210, [36.4333, 25.4167], {
        experienceId: 'santorini-caldera-hike',
      }),
      stop('Skaros Kayası', '12:00', 60, [36.4324, 25.4182]),
    ],
  ]),
  // Amsterdam
  route('amsterdam-canals-and-masters', 'amsterdam', 'culture', [
    [
      stop('Rijksmuseum', '09:00', 180, [52.36, 4.8853], { experienceId: 'amsterdam-rijksmuseum' }),
      stop('Van Gogh Müzesi', '13:30', 120, [52.3583, 4.8811]),
      stop('Magere Brug', '20:00', 90, [52.3636, 4.9025], {
        experienceId: 'amsterdam-canal-cruise',
      }),
    ],
    [
      stop('Anne Frank Evi', '09:30', 75, [52.3753, 4.8843], { hasNote: true }),
      stop('Begijnhof', '12:00', 30, [52.3694, 4.8901]),
      stop('Dam Meydanı', '14:00', 45, [52.3731, 4.8928]),
    ],
  ]),
  route('amsterdam-local-days', 'amsterdam', 'local-life', [
    [
      stop('Albert Cuyp Pazarı', '10:30', 90, [52.356, 4.8954]),
      stop('Vondelpark', '13:00', 90, [52.358, 4.868]),
      stop('Jordaan', '16:00', 150, [52.38, 4.8869], { experienceId: 'amsterdam-jordaan' }),
    ],
    [
      stop('Zaanse Schans', '09:30', 150, [52.4739, 4.8164], {
        experienceId: 'amsterdam-windmills',
      }),
      stop('Haarlem', '14:00', 180, [52.3814, 4.6356]),
    ],
  ]),
  route('amsterdam-north-by-night', 'amsterdam', 'nightlife', [
    [
      stop('NDSM', '15:00', 150, [52.4004, 4.893]),
      stop("A'DAM Kulesi", '19:00', 90, [52.3838, 4.9021]),
    ],
    [
      stop('Çiçek Pazarı', '15:00', 45, [52.3667, 4.8919]),
      stop('De Pijp', '18:00', 120, [52.356, 4.8929]),
      stop('Leidseplein', '21:30', 180, [52.3642, 4.883]),
    ],
  ]),
  // Londra
  route('london-royal-classics', 'london', 'culture', [
    [
      stop('Westminster Abbey', '09:30', 90, [51.4994, -0.1275]),
      stop('Big Ben', '11:15', 30, [51.5007, -0.1245]),
      stop('Buckingham Sarayı', '12:15', 45, [51.5008, -0.1419], { hasNote: true }),
      stop('British Museum', '15:00', 150, [51.5194, -0.1269], {
        experienceId: 'london-british-museum',
      }),
    ],
    [
      stop('Londra Kulesi', '09:00', 150, [51.5081, -0.0761]),
      stop('Tower Bridge', '12:00', 90, [51.5056, -0.0753], {
        experienceId: 'london-tower-bridge',
      }),
      stop('Tate Modern', '15:30', 120, [51.5078, -0.0994]),
    ],
  ]),
  route('london-markets-and-soho', 'london', 'nightlife', [
    [
      stop('Brick Lane', '11:00', 150, [51.5219, -0.0717]),
      stop('Camden Market', '15:30', 150, [51.5414, -0.1464]),
    ],
    [
      stop('Borough Market', '11:00', 120, [51.5056, -0.0908], {
        experienceId: 'london-borough-market',
      }),
      stop('Covent Garden', '15:00', 90, [51.5125, -0.1225]),
      stop('Soho', '19:00', 210, [51.5128, -0.1311], { experienceId: 'london-west-end' }),
    ],
  ]),
  route('london-parks-and-hills', 'london', 'nature', [
    [
      stop('Kew Bahçeleri', '10:00', 180, [51.4789, -0.2936]),
      stop('Hyde Park', '15:00', 90, [51.5086, -0.1636]),
    ],
    [
      stop('Greenwich Gözlemevi', '10:00', 150, [51.477, -0.0147], { hasNote: true }),
      stop('Hampstead Heath', '16:00', 120, [51.5603, -0.1608]),
    ],
  ]),
  // Interlaken
  route('interlaken-high-alps', 'interlaken', 'adventure', [
    [
      stop('Jungfraujoch', '09:00', 300, [46.5472, 7.9806], {
        experienceId: 'interlaken-jungfraujoch',
      }),
      stop('Harder Kulm', '18:00', 90, [46.7, 7.85]),
    ],
    [
      stop('Schilthorn', '09:30', 150, [46.5572, 7.8353]),
      stop('Mürren', '13:00', 120, [46.5594, 7.8922]),
      stop('Höhematte', '16:30', 90, [46.686, 7.8573], { experienceId: 'interlaken-paragliding' }),
    ],
  ]),
  route('interlaken-valleys-and-falls', 'interlaken', 'nature', [
    [
      stop('Lauterbrunnen', '09:30', 120, [46.595, 7.9074], {
        experienceId: 'interlaken-lauterbrunnen',
      }),
      stop('Trümmelbach Şelaleleri', '12:00', 75, [46.5691, 7.915], { hasNote: true }),
      stop('Wengen', '15:00', 120, [46.6056, 7.9214]),
    ],
    [
      stop('Grindelwald First', '09:30', 75, [46.66, 8.0544]),
      stop('Bachalpsee', '11:00', 150, [46.6694, 8.0233]),
    ],
  ]),
  route('interlaken-two-lakes', 'interlaken', 'romantic', [
    [
      stop('Brienz Gölü', '10:00', 120, [46.7167, 7.9667], {
        experienceId: 'interlaken-lake-brienz',
      }),
      stop('Iseltwald', '13:00', 90, [46.7, 7.9667]),
      stop('Giessbach Şelalesi', '15:30', 90, [46.7336, 8.0238]),
    ],
    [
      stop('Oberhofen Kalesi', '10:30', 90, [46.7297, 7.6686]),
      stop('Thun Gölü', '13:00', 120, [46.6833, 7.7167]),
      stop('Blausee', '16:00', 75, [46.5325, 7.6647]),
    ],
  ]),
  // Budapeşte
  route('budapest-baths-and-calm', 'budapest', 'wellness', [
    [
      stop('Széchenyi Hamamı', '09:00', 180, [47.5186, 19.0819], {
        experienceId: 'budapest-szechenyi',
      }),
      stop('Kahramanlar Meydanı', '12:30', 30, [47.515, 19.0778]),
      stop('Margaret Adası', '16:00', 120, [47.5275, 19.0475]),
    ],
    [
      stop('Gül Baba Türbesi', '10:00', 60, [47.516, 19.0349], { hasNote: true }),
      stop('Rudas Hamamı', '15:00', 150, [47.4891, 19.0479]),
    ],
  ]),
  route('budapest-two-banks', 'budapest', 'culture', [
    [
      stop('Balıkçı Tabyası', '08:30', 90, [47.5027, 19.0344], {
        experienceId: 'budapest-castle-hill',
      }),
      stop('Buda Kalesi', '10:30', 120, [47.4961, 19.0397]),
      stop('Zincir Köprü', '14:00', 45, [47.4989, 19.0436]),
      stop('Macaristan Parlamentosu', '20:00', 90, [47.5069, 19.0456], {
        experienceId: 'budapest-danube-night',
      }),
    ],
    [
      stop('Büyük Sinagog', '10:00', 90, [47.4958, 19.0608], { hasNote: true }),
      stop('Aziz İstvan Bazilikası', '12:30', 60, [47.5008, 19.0539]),
      stop('Büyük Pazar', '15:00', 75, [47.4867, 19.0589]),
    ],
  ]),
  route('budapest-ruin-bar-nights', 'budapest', 'nightlife', [
    [
      stop('Macar Devlet Operası', '17:00', 60, [47.5028, 19.0581]),
      stop('Szimpla Kert', '20:00', 210, [47.497, 19.0634], { experienceId: 'budapest-ruin-bars' }),
    ],
    [
      stop('Szentendre', '11:00', 180, [47.7044, 19.0686], { hasNote: true }),
      stop('Gellért Tepesi', '18:30', 90, [47.4864, 19.0458]),
    ],
  ]),
  // Kyoto
  route('kyoto-temples-and-gates', 'kyoto', 'culture', [
    [
      stop('Fushimi Inari', '07:00', 150, [34.9672, 135.7728], {
        experienceId: 'kyoto-fushimi-inari',
      }),
      stop('Kiyomizu-dera', '11:00', 90, [34.995, 135.785]),
      stop('Gion', '17:30', 150, [35.0035, 135.7751], { experienceId: 'kyoto-gion-evening' }),
    ],
    [
      stop('Altın Köşk (Kinkaku-ji)', '09:00', 60, [35.0395, 135.7285]),
      stop('Nijō Kalesi', '11:30', 90, [35.0142, 135.7475]),
      stop('Gümüş Köşk (Ginkaku-ji)', '15:00', 75, [35.0267, 135.7983]),
    ],
  ]),
  route('kyoto-bamboo-and-river', 'kyoto', 'nature', [
    [
      stop('Arashiyama Bambu Ormanı', '07:30', 90, [35.0167, 135.6711], {
        experienceId: 'kyoto-bamboo-grove',
      }),
      stop('Tenryū-ji', '09:30', 75, [35.016, 135.6738]),
      stop('Iwatayama Maymun Parkı', '11:30', 90, [35.0089, 135.6747]),
    ],
    [
      stop('Kurama-dera', '10:00', 120, [35.1181, 135.7707], { hasNote: true }),
      stop('Kifune Tapınağı', '13:30', 90, [35.1217, 135.7628]),
    ],
  ]),
  route('kyoto-tea-and-taste', 'kyoto', 'food', [
    [
      stop('Nishiki Pazarı', '11:00', 120, [35.005, 135.7661], {
        experienceId: 'kyoto-nishiki-market',
      }),
      stop('Felsefe Yolu', '15:00', 75, [35.0189, 135.7945]),
      stop('Ponto-chō', '19:00', 120, [35.008, 135.7711]),
    ],
    [
      stop('Byōdō-in, Uji', '09:30', 120, [34.8894, 135.8078]),
      stop('Tōdai-ji', '13:30', 75, [34.6892, 135.8397]),
      stop('Nara Parkı', '15:00', 90, [34.685, 135.85], { hasNote: true }),
    ],
  ]),
  // Seul
  route('seoul-palaces-and-hanoks', 'seoul', 'culture', [
    [
      stop('Gyeongbokgung Sarayı', '09:30', 150, [37.5799, 126.9768], {
        experienceId: 'seoul-gyeongbokgung',
      }),
      stop('Bukchon Hanok Köyü', '13:30', 90, [37.5831, 126.9836], { hasNote: true }),
      stop('Insadong', '16:00', 90, [37.573, 126.9862]),
    ],
    [
      stop('Changdeokgung Sarayı', '10:00', 150, [37.5794, 126.9928]),
      stop('Jogyesa', '14:00', 45, [37.5739, 126.9819]),
      stop('Cheonggyecheon', '18:00', 60, [37.57, 127.0064]),
    ],
  ]),
  route('seoul-street-food-days', 'seoul', 'food', [
    [
      stop('Gwangjang Pazarı', '11:30', 120, [37.57, 126.999], {
        experienceId: 'seoul-gwangjang-market',
      }),
      stop('Dongdaemun Design Plaza', '15:00', 75, [37.5669, 127.0094]),
      stop('Namsan Seul Kulesi', '18:00', 90, [37.5512, 126.9883]),
    ],
    [
      stop('Seongsu-dong', '11:00', 150, [37.5454, 127.0536]),
      stop('Starfield Kütüphanesi (COEX)', '15:00', 75, [37.5119, 127.0591]),
      stop('Itaewon', '19:00', 150, [37.5333, 126.9833]),
    ],
  ]),
  route('seoul-neon-and-river', 'seoul', 'nightlife', [
    [
      stop('Myeongdong', '15:00', 150, [37.5637, 126.984]),
      stop('Hongdae', '20:00', 210, [37.5577, 126.9265], { experienceId: 'seoul-hongdae-night' }),
    ],
    [
      stop('Bukhansan', '08:30', 300, [37.6608, 126.9933], { experienceId: 'seoul-bukhansan' }),
      stop('Banpo Hangang Parkı', '19:30', 120, [37.5089, 126.9939]),
    ],
  ]),
  // Jaipur
  route('jaipur-forts-and-palaces', 'jaipur', 'culture', [
    [
      stop('Amber Kalesi', '08:00', 180, [26.9859, 75.8507], { experienceId: 'jaipur-amber-fort' }),
      stop('Panna Meena Basamaklı Kuyusu', '11:30', 30, [26.989, 75.852]),
      stop('Jal Mahal', '16:30', 45, [26.9537, 75.8463]),
    ],
    [
      stop('Hawa Mahal', '08:30', 75, [26.9239, 75.8267], { experienceId: 'jaipur-hawa-mahal' }),
      stop('Şehir Sarayı', '10:30', 120, [26.9257, 75.8236]),
      stop('Jantar Mantar', '13:00', 75, [26.9247, 75.8244]),
    ],
  ]),
  route('jaipur-colour-and-craft', 'jaipur', 'shopping', [
    [
      stop('Albert Hall Müzesi', '10:00', 90, [26.9118, 75.8195]),
      stop('Bapu Çarşısı', '12:30', 90, [26.9165, 75.8228]),
      stop('Johari Çarşısı', '15:00', 180, [26.9159, 75.8248], { experienceId: 'jaipur-bazaars' }),
    ],
    [
      stop('Patrika Kapısı', '08:00', 60, [26.8415, 75.8014]),
      stop('Galta Ji', '10:30', 90, [26.9171, 75.8582]),
      stop('Birla Mandir', '18:00', 60, [26.8921, 75.8155]),
    ],
  ]),
  route('jaipur-sunset-ramparts', 'jaipur', 'photography', [
    [stop('Chand Baori', '10:00', 90, [27.0073, 76.6065], { hasNote: true })],
    [
      stop('Sisodia Rani Bahçesi', '10:00', 60, [26.8994, 75.8595]),
      stop('Jaigarh Kalesi', '15:00', 90, [26.9859, 75.8507]),
      stop('Nahargarh Kalesi', '17:30', 120, [26.9373, 75.8155], {
        experienceId: 'jaipur-nahargarh-sunset',
      }),
    ],
  ]),
  // Antalya
  route('antalya-old-harbour-days', 'antalya', 'sea', [
    [
      stop('Hadrianus Kapısı', '09:30', 30, [36.8852, 30.7085]),
      stop('Kaleiçi', '10:15', 120, [36.885, 30.705], { experienceId: 'antalya-kaleici' }),
      stop('Konyaaltı Plajı', '14:00', 210, [36.8648, 30.6449]),
    ],
    [
      stop('Lara Plajı', '10:00', 240, [36.8493, 30.8345]),
      stop('Aşağı Düden Şelalesi', '16:00', 75, [36.8509, 30.7831], {
        experienceId: 'antalya-duden',
      }),
      stop('Hıdırlık Kulesi', '19:00', 60, [36.8814, 30.7036]),
    ],
  ]),
  route('antalya-ancient-pamphylia', 'antalya', 'culture', [
    [
      stop('Perge', '09:30', 120, [36.9614, 30.8539]),
      stop('Aspendos', '13:00', 90, [36.9389, 31.1722], { experienceId: 'antalya-aspendos' }),
      stop('Side', '16:30', 150, [36.7667, 31.3889]),
    ],
    [
      stop('Suna & İnan Kıraç Kaleiçi Müzesi', '10:00', 75, [36.8845, 30.7075], { hasNote: true }),
      stop('Phaselis', '14:00', 150, [36.5236, 30.5522]),
    ],
  ]),
  route('antalya-canyons-and-peaks', 'antalya', 'adventure', [
    [stop('Köprülü Kanyon', '10:00', 300, [37.1922, 31.1808], { experienceId: 'antalya-rafting' })],
    [
      stop('Termessos', '09:30', 180, [36.9825, 30.4647], { hasNote: true }),
      stop('Kurşunlu Şelalesi', '14:30', 75, [37.0024, 30.8202]),
      stop('Tünektepe', '17:30', 75, [36.8348, 30.5842]),
    ],
  ]),
  // Trabzon
  route('trabzon-monastery-and-lake', 'trabzon', 'nature', [
    [
      stop('Sümela Manastırı', '09:30', 180, [40.69, 39.6583], { experienceId: 'trabzon-sumela' }),
      stop('Hamsiköy', '14:00', 90, [40.6876, 39.4822], { hasNote: true }),
    ],
    [stop('Uzungöl', '10:30', 240, [40.6192, 40.295], { experienceId: 'trabzon-uzungol' })],
  ]),
  route('trabzon-city-and-coast', 'trabzon', 'culture', [
    [
      stop('Trabzon Ayasofyası', '10:00', 75, [41.0033, 39.6961], {
        experienceId: 'trabzon-hagia-sophia',
      }),
      stop('Atatürk Köşkü', '12:00', 75, [40.9798, 39.6975]),
      stop('Kızlar Manastırı', '15:00', 45, [40.9985, 39.729]),
    ],
    [
      stop('Çal Mağarası', '10:30', 90, [40.865, 39.3793]),
      stop('Sera Gölü', '14:00', 60, [40.9853, 39.6146]),
      stop('Akçaabat', '18:00', 120, [41.0167, 39.55]),
    ],
  ]),
  route('trabzon-table-and-tea', 'trabzon', 'food', [
    [
      stop('Bedesten Çarşısı', '10:30', 90, [41.0079, 39.723]),
      stop('Trabzon Meydanı', '12:30', 60, [41.0052, 39.7308]),
      stop('Boztepe', '17:30', 90, [40.9982, 39.7315], { experienceId: 'trabzon-boztepe-tea' }),
    ],
    [stop('Rize Çay Bahçesi', '11:30', 120, [41.0288, 40.5184], { hasNote: true })],
  ]),
  // Pamukkale
  route('pamukkale-white-terraces', 'pamukkale', 'wellness', [
    [
      stop('Antik Havuz', '10:00', 120, [37.9261, 29.1256], {
        experienceId: 'pamukkale-antique-pool',
      }),
      stop('Pamukkale Travertenleri', '16:30', 150, [37.9245, 29.119], {
        experienceId: 'pamukkale-travertines',
      }),
    ],
    [
      stop('Karahayıt Kırmızı Su', '10:00', 120, [37.965, 29.1031]),
      stop('Kaklık Mağarası', '14:30', 75, [37.8558, 29.3857]),
    ],
  ]),
  route('pamukkale-ancient-cities', 'pamukkale', 'culture', [
    [
      stop('Hierapolis Nekropolü', '09:00', 60, [37.934, 29.119]),
      stop('Aziz Philippus Şehitliği', '10:30', 45, [37.9311, 29.1298]),
      stop('Hierapolis Tiyatrosu', '11:45', 75, [37.9268, 29.1292], {
        experienceId: 'pamukkale-hierapolis',
      }),
    ],
    [
      stop('Aphrodisias', '10:00', 180, [37.7083, 28.7236], { hasNote: true }),
      stop('Laodikeia', '16:00', 90, [37.8358, 29.1075]),
    ],
  ]),
  route('pamukkale-sky-and-lake', 'pamukkale', 'nature', [
    [
      stop('Pamukkale Doğal Parkı', '06:00', 120, [37.919, 29.118], {
        experienceId: 'pamukkale-balloon',
      }),
      stop('Bağbaşı Yaylası', '14:00', 150, [37.6964, 29.1434]),
    ],
    [stop('Salda Gölü', '10:30', 240, [37.55, 29.6833], { hasNote: true })],
  ]),
  // Gaziantep
  route('gaziantep-flavour-days', 'gaziantep', 'food', [
    [
      stop('Almacı Pazarı', '09:00', 120, [37.0615, 37.3868], {
        experienceId: 'gaziantep-baklava',
      }),
      stop('Emine Göğüş Mutfak Müzesi', '12:00', 60, [37.065, 37.384]),
      stop('Tahmis Kahvesi', '16:00', 60, [37.0612, 37.3877]),
    ],
    [
      stop('Kurtuluş Camii', '09:30', 30, [37.0602, 37.3756]),
      stop('Bey Mahallesi', '11:00', 120, [37.0624, 37.3769], { hasNote: true }),
    ],
  ]),
  route('gaziantep-mosaics-and-castle', 'gaziantep', 'culture', [
    [
      stop('Zeugma Mozaik Müzesi', '10:00', 150, [37.0756, 37.3856], {
        experienceId: 'gaziantep-zeugma',
      }),
      stop('Gaziantep Kalesi', '14:30', 60, [37.0664, 37.3833]),
      stop('Panorama 25 Aralık Müzesi', '16:00', 60, [37.0662, 37.3799]),
    ],
    [
      stop('Zeugma Antik Kenti', '10:00', 75, [37.0586, 37.8658]),
      stop('Halfeti', '13:00', 210, [37.2289, 37.9457], { experienceId: 'gaziantep-halfeti-boat' }),
    ],
  ]),
  route('gaziantep-craft-bazaars', 'gaziantep', 'shopping', [
    [
      stop('Bakırcılar Çarşısı', '10:30', 120, [37.0623, 37.3864], {
        experienceId: 'gaziantep-coppersmiths',
      }),
      stop('Zincirli Bedesten', '14:00', 75, [37.063, 37.3855]),
    ],
    [
      stop('Dülük Antik Kenti', '10:00', 90, [37.1535, 37.3621]),
      stop('Bey Mahallesi', '15:00', 120, [37.0624, 37.3769]),
    ],
  ]),
  // Şanlıurfa
  route('sanliurfa-dawn-of-history', 'sanliurfa', 'culture', [
    [
      stop('Şanlıurfa Arkeoloji Müzesi', '09:30', 150, [37.1537, 38.7823]),
      stop('Haleplibahçe Mozaik Müzesi', '12:15', 45, [37.1509, 38.7825]),
      stop('Göbeklitepe', '15:30', 120, [37.2236, 38.9217], {
        experienceId: 'sanliurfa-gobeklitepe',
      }),
    ],
    [
      stop('Karahantepe', '09:30', 90, [37.0925, 39.3036], { hasNote: true }),
      stop('Soğmatar', '12:00', 45, [36.9968, 39.3375]),
      stop('Harran', '15:00', 120, [36.8708, 39.025], { experienceId: 'sanliurfa-harran' }),
    ],
  ]),
  route('sanliurfa-bazaar-and-songs', 'sanliurfa', 'local-life', [
    [
      stop('Rızvaniye Camii', '10:00', 30, [37.1478, 38.7849]),
      stop('Gümrük Hanı', '11:00', 60, [37.1489, 38.7886]),
      stop('Kapalı Çarşı', '12:30', 90, [37.1485, 38.7925]),
      stop('Balıklıgöl', '18:00', 75, [37.1477, 38.7845], { experienceId: 'sanliurfa-balikligol' }),
    ],
    [
      stop('Urfa Ulu Camii', '11:00', 45, [37.1511, 38.7899]),
      stop('Eski Şehir konakları', '20:00', 210, [37.151, 38.789], {
        experienceId: 'sanliurfa-sira-gecesi',
      }),
    ],
  ]),
  route('sanliurfa-euphrates-escape', 'sanliurfa', 'photography', [
    [
      stop('Halfeti', '11:00', 180, [37.2289, 37.9457]),
      stop('Rumkale', '15:00', 90, [37.2719, 37.8381], { hasNote: true }),
    ],
    [
      stop('Urfa Kalesi', '17:00', 60, [37.1454, 38.784]),
      stop('Balıklıgöl', '18:30', 60, [37.1477, 38.7845], { experienceId: 'sanliurfa-balikligol' }),
    ],
  ]),
  // Eskişehir
  route('eskisehir-colourful-weekend', 'eskisehir', 'city-discovery', [
    [
      stop('Odunpazarı Evleri', '10:00', 120, [39.7651, 30.5242], {
        experienceId: 'eskisehir-odunpazari',
      }),
      stop('Odunpazarı Modern Müze', '13:00', 90, [39.7648, 30.5225], {
        experienceId: 'eskisehir-omm',
      }),
      stop('Porsuk Çayı ve Adalar', '17:00', 75, [39.777, 30.515], {
        experienceId: 'eskisehir-porsuk',
      }),
    ],
    [
      stop('Sazova Parkı', '10:30', 150, [39.7651, 30.4742], { hasNote: true }),
      stop('Kentpark', '15:00', 90, [39.7748, 30.5512]),
    ],
  ]),
  route('eskisehir-phrygian-traces', 'eskisehir', 'culture', [
    [
      stop('Kurşunlu Külliyesi', '10:00', 45, [39.763, 30.526]),
      stop('Çağdaş Cam Sanatları Müzesi', '11:00', 60, [39.7652, 30.5219]),
      stop('Balmumu Heykeller Müzesi', '13:30', 60, [39.765, 30.523]),
    ],
    [
      stop('Yazılıkaya (Midas Anıtı)', '10:30', 120, [39.2014, 30.7152], { hasNote: true }),
      stop('Frig Vadisi, Han', '14:00', 90, [39.1584, 30.8634]),
    ],
  ]),
  route('eskisehir-student-nights', 'eskisehir', 'nightlife', [
    [
      stop('Atlıhan El Sanatları Çarşısı', '15:00', 60, [39.7641, 30.5236]),
      stop('Porsuk Çayı ve Adalar', '17:00', 75, [39.777, 30.515], {
        experienceId: 'eskisehir-porsuk',
      }),
      stop('Barlar Sokağı', '21:00', 180, [39.7796, 30.5146], {
        experienceId: 'eskisehir-bar-street',
      }),
    ],
    [
      stop('Sıcak Sular Hamamları', '11:00', 90, [39.7674, 30.5177]),
      stop('Şelale Park', '17:30', 75, [39.7576, 30.5325]),
    ],
  ]),
  // Amasra
  route('amasra-castle-and-harbours', 'amasra', 'romantic', [
    [
      stop('Kemere Köprüsü', '10:00', 90, [41.7504, 32.3846], {
        experienceId: 'amasra-castle-walk',
      }),
      stop('Büyük Liman', '15:00', 60, [41.7467, 32.3876], { experienceId: 'amasra-boat-tour' }),
      stop('Küçük Liman', '19:00', 120, [41.7487, 32.384], { experienceId: 'amasra-fish-supper' }),
    ],
    [
      stop('Amasra Müzesi', '10:00', 60, [41.7471, 32.3831]),
      stop('Çekiciler Çarşısı', '11:30', 60, [41.7492, 32.3865]),
      stop('Boztepe', '18:30', 75, [41.7509, 32.3839]),
    ],
  ]),
  route('amasra-coves-and-sand', 'amasra', 'sea', [
    [
      stop('Çakraz Plajı', '10:30', 240, [41.7784, 32.4832]),
      stop('Küçük Liman', '19:00', 120, [41.7487, 32.384], { experienceId: 'amasra-fish-supper' }),
    ],
    [
      stop('İnkumu Plajı', '10:30', 240, [41.6603, 32.2174], { hasNote: true }),
      stop('Bartın Irmağı', '17:00', 75, [41.5963, 32.329]),
    ],
  ]),
  route('amasra-wild-coast', 'amasra', 'nature', [
    [
      stop('Kuşkayası Yol Anıtı', '09:30', 30, [41.727, 32.385]),
      stop('Güzelcehisar Lav Sütunları', '11:30', 90, [41.6471, 32.2089], {
        experienceId: 'amasra-lava-columns',
      }),
    ],
    [
      stop('Ulukaya Şelalesi', '10:30', 90, [41.6712, 32.7633]),
      stop('Kurucaşile', '15:00', 90, [41.8456, 32.7186], { hasNote: true }),
    ],
  ]),
  // Van
  route('van-lake-and-island', 'van', 'nature', [
    [
      stop('Kahvaltıcılar Sokağı', '08:30', 90, [38.501, 43.383], {
        experienceId: 'van-breakfast',
      }),
      stop('Akdamar Adası', '11:30', 180, [38.3417, 43.0353], { experienceId: 'van-akdamar' }),
      stop('Gevaş Selçuklu Mezarlığı', '16:00', 45, [38.3107, 43.1172]),
    ],
    [
      stop('Muradiye Şelalesi', '10:30', 90, [39.0566, 43.7568], { experienceId: 'van-muradiye' }),
      stop('Erciş Balık Bendi', '14:00', 75, [39.0049, 43.4706]),
    ],
  ]),
  route('van-urartu-kingdom', 'van', 'culture', [
    [
      stop('Van Müzesi', '10:00', 120, [38.5039, 43.3435]),
      stop('Van Kalesi', '17:30', 90, [38.5025, 43.34], { experienceId: 'van-fortress-sunset' }),
    ],
    [
      stop('Çavuştepe', '10:00', 60, [38.3477, 43.4502]),
      stop('Hoşap Kalesi', '12:00', 75, [38.3172, 43.8017], { hasNote: true }),
    ],
  ]),
  route('van-breakfast-and-cats', 'van', 'local-life', [
    [
      stop('Kahvaltıcılar Sokağı', '09:00', 120, [38.501, 43.383], {
        experienceId: 'van-breakfast',
      }),
      stop('Van Kedisi Evi', '13:00', 45, [38.5734, 43.2808]),
      stop('Tuşba Sahili', '18:00', 75, [38.555, 43.283]),
    ],
    [
      stop('Edremit Sahili', '10:30', 150, [38.42, 43.256]),
      stop('Altınsaç Koyu', '15:00', 120, [38.4061, 42.8914]),
    ],
  ]),
  // Datça
  route('datca-cove-to-cove', 'datca', 'sea', [
    [
      stop('Hayıtbükü', '10:00', 120, [36.6845, 27.5725]),
      stop('Ovabükü', '12:30', 120, [36.6807, 27.5593]),
      stop('Palamutbükü', '15:00', 180, [36.6745, 27.5036], { experienceId: 'datca-coves' }),
    ],
    [stop('Datça Limanı', '10:00', 420, [36.7227, 27.69], { experienceId: 'datca-boat-day' })],
  ]),
  route('datca-knidos-and-stone', 'datca', 'romantic', [
    [
      stop('Palamutbükü', '11:00', 180, [36.6745, 27.5036], { experienceId: 'datca-coves' }),
      stop('Knidos', '17:00', 150, [36.6858, 27.375], { experienceId: 'datca-knidos' }),
    ],
    [
      stop('Kargı Koyu', '10:30', 180, [36.7002, 27.6755]),
      stop('Can Yücel Evi', '18:00', 30, [36.7432, 27.6675]),
      stop('Eski Datça', '18:45', 120, [36.7391, 27.665], { experienceId: 'datca-old-town' }),
    ],
  ]),
  route('datca-slow-nature', 'datca', 'nature', [
    [
      stop('Kızlan Yel Değirmenleri', '09:30', 45, [36.7733, 27.6927]),
      stop('Mesudiye', '11:30', 90, [36.701, 27.5699]),
      stop('Kızılbük', '14:00', 180, [36.6782, 27.5221]),
    ],
    [
      stop('Balıkaşıran', '10:00', 60, [36.792, 28.003], { hasNote: true }),
      stop('Ilıca Gölü', '16:00', 60, [36.723, 27.692]),
      stop('Kumluk Plajı', '17:15', 120, [36.726, 27.6869]),
    ],
  ]),
  // Bursa
  route('bursa-first-capital', 'bursa', 'culture', [
    [
      stop('Bursa Ulu Camii', '09:30', 60, [40.1839, 29.0617]),
      stop('Koza Han', '11:00', 120, [40.1843, 29.0635], { experienceId: 'bursa-silk-bazaar' }),
      stop('Tophane Saat Kulesi', '17:30', 60, [40.187, 29.056]),
    ],
    [
      stop('Yeşil Cami', '09:30', 45, [40.1819, 29.0744]),
      stop('Yeşil Türbe', '10:30', 30, [40.1814, 29.0747]),
      stop('Irgandı Köprüsü', '11:30', 45, [40.1818, 29.071]),
      stop('Muradiye Külliyesi', '14:30', 75, [40.1909, 29.0461]),
    ],
  ]),
  route('bursa-mountain-and-springs', 'bursa', 'wellness', [
    [
      stop('Bursa Teleferik', '09:30', 45, [40.1712, 29.0833]),
      stop('Uludağ', '10:30', 240, [40.0706, 29.2215], { experienceId: 'bursa-uludag' }),
      stop('Eski Kaplıca, Çekirge', '18:00', 120, [40.2022, 29.0239], {
        experienceId: 'bursa-thermal-bath',
      }),
    ],
    [
      stop('İnkaya Çınarı', '10:30', 60, [40.1825, 29.0168], { hasNote: true }),
      stop('Saitabat Şelalesi', '14:00', 90, [40.1474, 29.225]),
    ],
  ]),
  route('bursa-villages-and-lake', 'bursa', 'local-life', [
    [
      stop('Cumalıkızık', '09:30', 180, [40.175, 29.1731], { experienceId: 'bursa-cumalikizik' }),
      stop('Koza Han', '15:00', 90, [40.1843, 29.0635], { experienceId: 'bursa-silk-bazaar' }),
    ],
    [
      stop('Gölyazı', '10:00', 150, [40.1661, 28.6782]),
      stop('Tirilye', '15:00', 150, [40.3922, 28.7944], { hasNote: true }),
    ],
  ]),
];
