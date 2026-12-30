import type { RestaurantInput } from '@/data/schemas';

type RestaurantDraft = Pick<RestaurantInput, 'id' | 'kind' | 'name'> & {
  /** Where to look on the map when it is not in the city itself. */
  searchIn?: string;
};

/**
 * Well-known places to eat and drink in each mock city. Most were looked up on the web in
 * December 2026, but not all: check that each is open before a release. The district and what
 * the place is known for live in the content locale files under `cities.<id>.restaurants`.
 */
export const CITY_RESTAURANTS: Record<string, RestaurantDraft[]> = {
  kas: [
    { id: 'bi-lokma', kind: 'restaurant', name: 'Bi Lokma' },
    { id: 'bahce', kind: 'restaurant', name: 'Bahçe Restaurant' },
    { id: 'smileys', kind: 'restaurant', name: 'Smiley’s' },
  ],
  bozcaada: [
    { id: 'koreli', kind: 'restaurant', name: 'Koreli' },
    { id: 'cabali', kind: 'restaurant', name: 'Cabalı Meyhane' },
    { id: 'cicek', kind: 'cafe', name: 'Çiçek Pastanesi' },
  ],
  ayvalik: [
    { id: 'seytanin-kahvesi', kind: 'cafe', name: 'Şeytanın Kahvesi' },
    { id: 'bay-nihat', kind: 'restaurant', name: 'Bay Nihat', searchIn: 'Cunda, Ayvalık' },
    { id: 'tas-kahve', kind: 'cafe', name: 'Taş Kahve', searchIn: 'Cunda, Ayvalık' },
  ],
  mardin: [
    { id: 'cercis-murat', kind: 'restaurant', name: 'Cercis Murat Konağı' },
    { id: 'seyri-merdin', kind: 'restaurant', name: 'Seyr-i Merdin' },
    { id: 'rido', kind: 'restaurant', name: 'Kebapçı Rıdo' },
  ],
  safranbolu: [
    { id: 'sehzade', kind: 'restaurant', name: 'Kadıoğlu Şehzade Sofrası' },
    { id: 'tasev', kind: 'restaurant', name: 'Taşev Sanat ve Şarap Evi' },
    { id: 'imren', kind: 'bakery', name: 'İmren Lokumları' },
  ],
  istanbul: [
    { id: 'ciya', kind: 'restaurant', name: 'Çiya Sofrası' },
    { id: 'pandeli', kind: 'restaurant', name: 'Pandeli' },
    { id: 'gulluoglu', kind: 'bakery', name: 'Karaköy Güllüoğlu' },
    { id: 'vefa', kind: 'cafe', name: 'Vefa Bozacısı' },
  ],
  bodrum: [
    { id: 'orfoz', kind: 'restaurant', name: 'Orfoz' },
    { id: 'limon', kind: 'restaurant', name: 'Limon Gümüşlük', searchIn: 'Gümüşlük, Bodrum' },
  ],
  ayder: [
    { id: 'cinciva', kind: 'cafe', name: 'Çinçiva Kafe', searchIn: 'Şenyuva, Çamlıhemşin' },
    { id: 'alabalik', kind: 'restaurant', name: 'Ayder Alabalık Çiftliği' },
  ],
  kapadokya: [
    { id: 'dibek', kind: 'restaurant', name: 'Dibek', searchIn: 'Göreme, Nevşehir' },
    { id: 'topdeck', kind: 'restaurant', name: 'Topdeck Cave', searchIn: 'Göreme, Nevşehir' },
  ],
  fethiye: [
    { id: 'cin-bal', kind: 'restaurant', name: 'Cin Bal', searchIn: 'Kayaköy, Fethiye' },
    { id: 'megri', kind: 'restaurant', name: 'Meğri Lokantası' },
  ],
  gokceada: [
    { id: 'barba-yorgo', kind: 'restaurant', name: 'Barba Yorgo' },
    { id: 'madam', kind: 'cafe', name: 'Madam’ın Dibek Kahvesi' },
    { id: 'mustafanin-kayfesi', kind: 'cafe', name: 'Mustafa’nın Kayfesi' },
  ],
  izmir: [
    { id: 'dostlar', kind: 'bakery', name: 'Alsancak Dostlar Fırını' },
    { id: 'sevki', kind: 'restaurant', name: 'Kumrucu Şevki', searchIn: 'Çeşme, İzmir' },
  ],
  kotor: [
    { id: 'galion', kind: 'restaurant', name: 'Galion' },
    { id: 'scala-santa', kind: 'restaurant', name: 'Konoba Scala Santa' },
    { id: 'stari-mlini', kind: 'restaurant', name: 'Stari Mlini', searchIn: 'Ljuta, Kotor' },
  ],
  sarajevo: [
    { id: 'zeljo', kind: 'restaurant', name: 'Ćevabdžinica Željo' },
    { id: 'bosna', kind: 'bakery', name: 'Buregdžinica Bosna' },
    { id: 'inat-kuca', kind: 'restaurant', name: 'Inat Kuća' },
  ],
  lisbon: [
    { id: 'pasteis-de-belem', kind: 'bakery', name: 'Pastéis de Belém' },
    { id: 'ramiro', kind: 'restaurant', name: 'Cervejaria Ramiro' },
    { id: 'brasileira', kind: 'cafe', name: 'A Brasileira' },
    { id: 'ginjinha', kind: 'bar', name: 'A Ginjinha' },
  ],
  tbilisi: [
    { id: 'barbarestan', kind: 'restaurant', name: 'Barbarestan' },
    { id: 'shavi-lomi', kind: 'restaurant', name: 'Shavi Lomi' },
    { id: 'leila', kind: 'cafe', name: 'Café Leila' },
  ],
  rome: [
    { id: 'armando', kind: 'restaurant', name: 'Armando al Pantheon' },
    { id: 'roscioli', kind: 'restaurant', name: 'Roscioli' },
    { id: 'sant-eustachio', kind: 'cafe', name: 'Sant’Eustachio Il Caffè' },
    { id: 'giolitti', kind: 'cafe', name: 'Giolitti' },
  ],
  barcelona: [
    { id: 'set-portes', kind: 'restaurant', name: '7 Portes' },
    { id: 'quatre-gats', kind: 'cafe', name: 'Els Quatre Gats' },
    { id: 'quimet', kind: 'bar', name: 'Quimet & Quimet' },
    { id: 'viader', kind: 'cafe', name: 'Granja Viader' },
  ],
  paris: [
    { id: 'procope', kind: 'restaurant', name: 'Le Procope' },
    { id: 'chartier', kind: 'restaurant', name: 'Bouillon Chartier' },
    { id: 'flore', kind: 'cafe', name: 'Café de Flore' },
    { id: 'angelina', kind: 'cafe', name: 'Angelina' },
  ],
  prague: [
    { id: 'u-fleku', kind: 'bar', name: 'U Fleků' },
    { id: 'savoy', kind: 'cafe', name: 'Café Savoy' },
    { id: 'louvre', kind: 'cafe', name: 'Café Louvre' },
  ],
  ohrid: [
    { id: 'antiko', kind: 'restaurant', name: 'Restaurant Antiko' },
    { id: 'letna-bavca', kind: 'restaurant', name: 'Letna Bavča Kaneo' },
  ],
  dubai: [
    { id: 'al-ustad', kind: 'restaurant', name: 'Al Ustad Special Kabab' },
    { id: 'ravi', kind: 'restaurant', name: 'Ravi Restaurant' },
    { id: 'arabian-tea-house', kind: 'cafe', name: 'Arabian Tea House' },
  ],
  petra: [
    { id: 'moms-recipe', kind: 'restaurant', name: 'My Mom’s Recipe', searchIn: 'Wadi Musa' },
    { id: 'cave-bar', kind: 'bar', name: 'The Cave Bar', searchIn: 'Wadi Musa' },
    { id: 'petra-kitchen', kind: 'restaurant', name: 'Petra Kitchen', searchIn: 'Wadi Musa' },
  ],
  marrakech: [
    { id: 'al-fassia', kind: 'restaurant', name: 'Al Fassia' },
    { id: 'chez-lamine', kind: 'restaurant', name: 'Chez Lamine Hadj Mustapha' },
    { id: 'nomad', kind: 'restaurant', name: 'Nomad' },
  ],
  cairo: [
    { id: 'abou-tarek', kind: 'restaurant', name: 'Koshary Abou Tarek' },
    { id: 'fishawy', kind: 'cafe', name: 'El Fishawy' },
    { id: 'riche', kind: 'cafe', name: 'Café Riche' },
    { id: 'felfela', kind: 'restaurant', name: 'Felfela' },
  ],
  'cape-town': [
    { id: 'la-colombe', kind: 'restaurant', name: 'La Colombe' },
    { id: 'gold', kind: 'restaurant', name: 'GOLD Restaurant' },
    { id: 'biesmiellah', kind: 'restaurant', name: 'Biesmiellah' },
  ],
  tokyo: [
    { id: 'kanda-yabu', kind: 'restaurant', name: 'Kanda Yabu Soba' },
    { id: 'kamiya', kind: 'bar', name: 'Kamiya Bar' },
    { id: 'tonki', kind: 'restaurant', name: 'Tonki' },
  ],
  bangkok: [
    { id: 'thipsamai', kind: 'restaurant', name: 'Thipsamai' },
    { id: 'krua-apsorn', kind: 'restaurant', name: 'Krua Apsorn' },
    { id: 'wattana-panich', kind: 'restaurant', name: 'Wattana Panich' },
  ],
  bali: [
    { id: 'ibu-oka', kind: 'restaurant', name: 'Warung Ibu Oka', searchIn: 'Ubud, Bali' },
    { id: 'bebek-bengil', kind: 'restaurant', name: 'Bebek Bengil', searchIn: 'Ubud, Bali' },
    { id: 'naughty-nuris', kind: 'restaurant', name: 'Naughty Nuri’s', searchIn: 'Ubud, Bali' },
  ],
  'new-york': [
    { id: 'katz', kind: 'restaurant', name: 'Katz’s Delicatessen' },
    { id: 'joes', kind: 'restaurant', name: 'Joe’s Pizza' },
    { id: 'russ', kind: 'cafe', name: 'Russ & Daughters' },
    { id: 'oyster-bar', kind: 'restaurant', name: 'Grand Central Oyster Bar' },
  ],
  'mexico-city': [
    { id: 'cardenal', kind: 'restaurant', name: 'El Cardenal', searchIn: 'Ciudad de México' },
    { id: 'tacuba', kind: 'restaurant', name: 'Café de Tacuba', searchIn: 'Ciudad de México' },
    { id: 'moro', kind: 'bakery', name: 'Churrería El Moro', searchIn: 'Ciudad de México' },
    { id: 'contramar', kind: 'restaurant', name: 'Contramar', searchIn: 'Ciudad de México' },
  ],
  rio: [
    { id: 'colombo', kind: 'cafe', name: 'Confeitaria Colombo' },
    { id: 'mineiro', kind: 'restaurant', name: 'Bar do Mineiro' },
    { id: 'cervantes', kind: 'bar', name: 'Cervantes' },
  ],
  cusco: [
    { id: 'chicha', kind: 'restaurant', name: 'Chicha por Gastón Acurio' },
    { id: 'pachapapa', kind: 'restaurant', name: 'Pachapapa' },
    { id: 'cicciolina', kind: 'restaurant', name: 'Cicciolina' },
  ],
  sydney: [
    { id: 'harrys', kind: 'restaurant', name: 'Harry’s Café de Wheels' },
    { id: 'bills', kind: 'cafe', name: 'bills' },
    { id: 'bennelong', kind: 'restaurant', name: 'Bennelong' },
  ],
  queenstown: [
    { id: 'fergburger', kind: 'restaurant', name: 'Fergburger' },
    { id: 'rata', kind: 'restaurant', name: 'Rātā' },
    { id: 'vudu', kind: 'cafe', name: 'Vudu Cafe & Larder' },
  ],
  positano: [
    { id: 'chez-black', kind: 'restaurant', name: 'Chez Black' },
    { id: 'da-adolfo', kind: 'restaurant', name: 'Da Adolfo', searchIn: 'Laurito, Positano' },
    { id: 'da-vincenzo', kind: 'restaurant', name: 'Da Vincenzo' },
  ],
  hallstatt: [
    { id: 'seewirt', kind: 'restaurant', name: 'Seewirt Zauner' },
    { id: 'braugasthof', kind: 'restaurant', name: 'Bräugasthof' },
    { id: 'konditorei-zauner', kind: 'bakery', name: 'Konditorei Zauner', searchIn: 'Bad Ischl' },
  ],
  vienna: [
    { id: 'figlmuller', kind: 'restaurant', name: 'Figlmüller' },
    { id: 'cafe-central', kind: 'cafe', name: 'Café Central' },
    { id: 'sacher', kind: 'cafe', name: 'Café Sacher' },
    { id: 'demel', kind: 'bakery', name: 'Demel' },
  ],
  venice: [
    { id: 'do-mori', kind: 'bar', name: 'Cantina Do Mori' },
    { id: 'florian', kind: 'cafe', name: 'Caffè Florian' },
    { id: 'harrys-bar', kind: 'bar', name: 'Harry’s Bar' },
  ],
  santorini: [
    { id: 'metaxi-mas', kind: 'restaurant', name: 'Metaxi Mas', searchIn: 'Exo Gonia, Santorini' },
    { id: 'selene', kind: 'restaurant', name: 'Selene' },
    { id: 'dimitris', kind: 'restaurant', name: 'Dimitris Ammoudi' },
  ],
  amsterdam: [
    { id: 'winkel', kind: 'cafe', name: 'Winkel 43' },
    { id: 'frens', kind: 'restaurant', name: 'Frens Haringhandel' },
    { id: 'het-ij', kind: 'bar', name: 'Brouwerij ’t IJ' },
  ],
  london: [
    { id: 'rules', kind: 'restaurant', name: 'Rules' },
    { id: 'st-john', kind: 'restaurant', name: 'St. JOHN' },
    { id: 'beigel-bake', kind: 'bakery', name: 'Beigel Bake' },
    { id: 'pellicci', kind: 'cafe', name: 'E. Pellicci' },
  ],
  interlaken: [
    { id: 'taverne', kind: 'restaurant', name: 'Restaurant Taverne' },
    { id: 'stadthaus', kind: 'restaurant', name: 'Restaurant Stadthaus', searchIn: 'Unterseen' },
    { id: 'krebs', kind: 'restaurant', name: 'Restaurant Krebs' },
  ],
  budapest: [
    { id: 'gundel', kind: 'restaurant', name: 'Gundel' },
    { id: 'new-york', kind: 'cafe', name: 'New York Café' },
    { id: 'ruszwurm', kind: 'bakery', name: 'Ruszwurm' },
    { id: 'gerbeaud', kind: 'cafe', name: 'Gerbeaud' },
  ],
  kyoto: [
    { id: 'owariya', kind: 'restaurant', name: 'Honke Owariya' },
    { id: 'kikunoi', kind: 'restaurant', name: 'Kikunoi Honten' },
    {
      id: 'nakamura-tokichi',
      kind: 'cafe',
      name: 'Nakamura Tokichi Honten',
      searchIn: 'Uji, Kyoto',
    },
  ],
  seoul: [
    { id: 'tosokchon', kind: 'restaurant', name: 'Tosokchon Samgyetang' },
    { id: 'myeongdong-kyoja', kind: 'restaurant', name: 'Myeongdong Kyoja' },
    { id: 'imun', kind: 'restaurant', name: 'Imun Seolnongtang' },
  ],
  jaipur: [
    { id: 'lmb', kind: 'restaurant', name: 'Laxmi Mishthan Bhandar (LMB)' },
    { id: 'lassiwala', kind: 'cafe', name: 'Lassiwala' },
    { id: 'rawat', kind: 'bakery', name: 'Rawat Mishthan Bhandar' },
  ],
  antalya: [
    { id: '7-mehmet', kind: 'restaurant', name: '7 Mehmet' },
    { id: 'ramazan', kind: 'restaurant', name: 'Şişçi Ramazan' },
    { id: 'tevfik', kind: 'bakery', name: 'Börekçi Tevfik' },
  ],
  trabzon: [
    { id: 'nihat-usta', kind: 'restaurant', name: 'Nihat Usta', searchIn: 'Akçaabat, Trabzon' },
    { id: 'cemil-usta', kind: 'restaurant', name: 'Cemil Usta' },
    { id: 'kalender', kind: 'restaurant', name: 'Kalender' },
  ],
  pamukkale: [
    { id: 'enver', kind: 'restaurant', name: 'Kebapçı Enver', searchIn: 'Denizli' },
    { id: 'haci', kind: 'restaurant', name: 'Kebapçı Hacı', searchIn: 'Denizli' },
  ],
  gaziantep: [
    { id: 'imam-cagdas', kind: 'restaurant', name: 'İmam Çağdaş' },
    { id: 'metanet', kind: 'restaurant', name: 'Metanet Lokantası' },
    { id: 'zekeriya', kind: 'bakery', name: 'Katmerci Zekeriya Usta' },
    { id: 'tahmis', kind: 'cafe', name: 'Tahmis Kahvesi' },
  ],
  sanliurfa: [
    { id: 'aziz-usta', kind: 'restaurant', name: 'Ciğerci Aziz Usta' },
    { id: 'cevahir-han', kind: 'restaurant', name: 'Cevahir Han' },
    { id: 'culcuoglu', kind: 'restaurant', name: 'Çulcuoğlu' },
  ],
  eskisehir: [
    { id: 'papagan', kind: 'restaurant', name: 'Papağan Çibörek' },
    { id: 'abdusselam', kind: 'restaurant', name: 'Abdüsselam Balaban Kebap' },
    { id: 'karakedi', kind: 'cafe', name: 'Karakedi Bozacısı' },
  ],
  amasra: [
    { id: 'canli-balik', kind: 'restaurant', name: 'Canlı Balık (Mustafa Amca)' },
    { id: 'cesmi-cihan', kind: 'restaurant', name: 'Çeşm-i Cihan' },
  ],
  van: [
    { id: 'sutcu-kenan', kind: 'cafe', name: 'Sütçü Kenan' },
    { id: 'sutcu-fevzi', kind: 'cafe', name: 'Sütçü Fevzi' },
  ],
  datca: [
    { id: 'ege-meyhanesi', kind: 'restaurant', name: 'Ege Meyhanesi' },
    { id: 'emek-balik', kind: 'restaurant', name: 'Emek Balık' },
    { id: 'meze-evi', kind: 'restaurant', name: 'Datça Meze Evi' },
  ],
  bursa: [
    { id: 'iskender', kind: 'restaurant', name: 'Kebapçı İskender', searchIn: 'Bursa' },
    { id: 'uludag-kebapcisi', kind: 'restaurant', name: 'Uludağ Kebapçısı' },
    { id: 'kafkas', kind: 'bakery', name: 'Kafkas' },
  ],
  porto: [
    { id: 'majestic', kind: 'cafe', name: 'Majestic Café' },
    { id: 'santiago', kind: 'restaurant', name: 'Café Santiago' },
    { id: 'guedes', kind: 'restaurant', name: 'Casa Guedes' },
  ],
  florence: [
    { id: 'antico-vinaio', kind: 'restaurant', name: 'All’Antico Vinaio' },
    { id: 'mario', kind: 'restaurant', name: 'Trattoria Mario' },
    { id: 'vivoli', kind: 'cafe', name: 'Vivoli' },
  ],
  seville: [
    { id: 'rinconcillo', kind: 'restaurant', name: 'El Rinconcillo' },
    { id: 'morales', kind: 'bar', name: 'Casa Morales' },
    { id: 'santa-cruz', kind: 'bar', name: 'Bodega Santa Cruz' },
  ],
  nice: [
    { id: 'pipo', kind: 'restaurant', name: 'Chez Pipo' },
    { id: 'fenocchio', kind: 'cafe', name: 'Fenocchio' },
    { id: 'merenda', kind: 'restaurant', name: 'La Merenda' },
  ],
  athens: [
    { id: 'diporto', kind: 'restaurant', name: 'Diporto' },
    { id: 'krinos', kind: 'cafe', name: 'Krinos' },
    { id: 'brettos', kind: 'bar', name: 'Brettos' },
  ],
  mostar: [
    { id: 'sadrvan', kind: 'restaurant', name: 'Šadrvan' },
    { id: 'hindin-han', kind: 'restaurant', name: 'Hindin Han' },
    { id: 'tima-irma', kind: 'restaurant', name: 'Tima-Irma' },
  ],
  edinburgh: [
    { id: 'sheep-heid', kind: 'bar', name: 'The Sheep Heid Inn' },
    { id: 'witchery', kind: 'restaurant', name: 'The Witchery by the Castle' },
    { id: 'marys', kind: 'cafe', name: 'Mary’s Milk Bar' },
  ],
  osaka: [
    { id: 'mizuno', kind: 'restaurant', name: 'Mizuno' },
    { id: 'daruma', kind: 'restaurant', name: 'Kushikatsu Daruma' },
    { id: 'kani-doraku', kind: 'restaurant', name: 'Kani Dōraku' },
  ],
  'chiang-mai': [
    { id: 'khun-yai', kind: 'restaurant', name: 'Khao Soi Khun Yai' },
    { id: 'huen-phen', kind: 'restaurant', name: 'Huen Phen' },
    { id: 'ristr8to', kind: 'cafe', name: 'Ristr8to' },
  ],
  luxor: [
    { id: 'sofra', kind: 'restaurant', name: 'Sofra' },
    { id: 'al-sahaby', kind: 'restaurant', name: 'Al-Sahaby Lane' },
  ],
  'san-francisco': [
    { id: 'taqueria', kind: 'restaurant', name: 'La Taqueria' },
    { id: 'tartine', kind: 'bakery', name: 'Tartine Bakery' },
    { id: 'swan', kind: 'restaurant', name: 'Swan Oyster Depot' },
    { id: 'buena-vista', kind: 'cafe', name: 'The Buena Vista' },
  ],
  batumi: [
    { id: 'retro', kind: 'restaurant', name: 'Retro' },
    { id: 'laguna', kind: 'restaurant', name: 'Laguna' },
    { id: 'fanfan', kind: 'restaurant', name: 'Fanfan' },
  ],
};
