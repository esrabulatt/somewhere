/**
 * Where to stay and what to eat in each mock city: ids and illustrative nightly prices (TRY,
 * double room). The text lives in the content locale files under `cities.<id>.stays` and
 * `cities.<id>.dishes`. Rough placeholders, not researched prices; the API replaces them.
 */
export const CITY_GUIDES: Record<string, { stays: [string, number][]; dishes: string[] }> = {
  kas: {
    stays: [
      ['center', 3500],
      ['peninsula', 6000],
    ],
    dishes: ['hibes', 'piyaz', 'seafood'],
  },
  bozcaada: {
    stays: [
      ['village', 4500],
      ['vineyards', 5500],
    ],
    dishes: ['tomato-jam', 'kum-kurabiyesi', 'wine'],
  },
  ayvalik: {
    stays: [
      ['old-town', 3000],
      ['cunda', 4000],
    ],
    dishes: ['toast', 'lor-tatlisi', 'olive-oil'],
  },
  mardin: {
    stays: [
      ['old-mardin', 3000],
      ['midyat', 2500],
    ],
    dishes: ['kaburga', 'ikbebet', 'sembusek'],
  },
  safranbolu: {
    stays: [
      ['carsi', 2500],
      ['baglar', 2200],
    ],
    dishes: ['lokum', 'bukme', 'kuyu-kebabi'],
  },
  istanbul: {
    stays: [
      ['moda', 3500],
      ['galata', 4500],
    ],
    dishes: ['balik-ekmek', 'midye', 'meze'],
  },
  bodrum: {
    stays: [
      ['center', 4500],
      ['gumusluk', 5500],
    ],
    dishes: ['cokertme', 'mandarin', 'borulce'],
  },
  ayder: {
    stays: [
      ['plateau', 2500],
      ['firtina', 2000],
    ],
    dishes: ['muhlama', 'hamsili-pilav', 'laz-boregi'],
  },
  kapadokya: {
    stays: [
      ['goreme', 4500],
      ['uchisar', 6000],
    ],
    dishes: ['testi-kebabi', 'manti', 'wine'],
  },
  fethiye: {
    stays: [
      ['oludeniz', 3500],
      ['paspatur', 2800],
    ],
    dishes: ['fish-market', 'gozleme'],
  },
  gokceada: {
    stays: [
      ['villages', 3000],
      ['kalekoy', 3500],
    ],
    dishes: ['dibek', 'cheese', 'octopus'],
  },
  izmir: {
    stays: [
      ['alsancak', 3000],
      ['konak', 2500],
    ],
    dishes: ['boyoz', 'kumru', 'gevrek'],
  },
  kotor: {
    stays: [
      ['old-town', 4500],
      ['dobrota', 4000],
    ],
    dishes: ['prsut', 'black-risotto', 'buzara'],
  },
  sarajevo: {
    stays: [
      ['bascarsija', 2500],
      ['center', 2800],
    ],
    dishes: ['cevapi', 'burek', 'coffee'],
  },
  lisbon: {
    stays: [
      ['baixa', 5500],
      ['alfama', 4500],
    ],
    dishes: ['pastel', 'bacalhau', 'bifana'],
  },
  tbilisi: {
    stays: [
      ['old-tbilisi', 2500],
      ['sololaki', 2200],
    ],
    dishes: ['khachapuri', 'khinkali', 'churchkhela'],
  },
  rome: {
    stays: [
      ['monti', 6500],
      ['trastevere', 6000],
    ],
    dishes: ['carbonara', 'suppli', 'maritozzo'],
  },
  barcelona: {
    stays: [
      ['el-born', 6500],
      ['gracia', 5500],
    ],
    dishes: ['pa-amb-tomaquet', 'fideua', 'crema-catalana'],
  },
  paris: {
    stays: [
      ['marais', 8500],
      ['montmartre', 6500],
    ],
    dishes: ['croissant', 'onion-soup', 'macaron'],
  },
  prague: {
    stays: [
      ['mala-strana', 4800],
      ['vinohrady', 3500],
    ],
    dishes: ['svickova', 'goulash', 'chlebicky'],
  },
  ohrid: {
    stays: [
      ['old-town', 2200],
      ['sveti-stefan', 2800],
    ],
    dishes: ['tavce-gravce', 'ajvar', 'gjomleze'],
  },
  dubai: {
    stays: [
      ['marina', 7000],
      ['deira', 3000],
    ],
    dishes: ['machboos', 'luqaimat', 'karak'],
  },
  petra: {
    stays: [
      ['wadi-musa', 3200],
      ['wadi-rum', 4000],
    ],
    dishes: ['mansaf', 'zarb', 'maqluba'],
  },
  marrakech: {
    stays: [
      ['medina', 3200],
      ['gueliz', 2800],
    ],
    dishes: ['tagine', 'tanjia', 'mint-tea'],
  },
  cairo: {
    stays: [
      ['zamalek', 3000],
      ['giza', 2600],
    ],
    dishes: ['koshari', 'ful', 'molokhia'],
  },
  'cape-town': {
    stays: [
      ['sea-point', 4500],
      ['gardens', 3800],
    ],
    dishes: ['bobotie', 'bunny-chow', 'malva'],
  },
  tokyo: {
    stays: [
      ['asakusa', 4200],
      ['shinjuku', 6000],
    ],
    dishes: ['ramen', 'sushi', 'monjayaki'],
  },
  bangkok: {
    stays: [
      ['riverside', 4200],
      ['ari', 2400],
    ],
    dishes: ['pad-thai', 'boat-noodles', 'mango-sticky-rice'],
  },
  bali: {
    stays: [
      ['ubud', 2800],
      ['sanur', 3000],
    ],
    dishes: ['nasi-campur', 'babi-guling', 'sate-lilit'],
  },
  'new-york': {
    stays: [
      ['lower-east', 11000],
      ['long-island-city', 7500],
    ],
    dishes: ['pizza-slice', 'bagel', 'pastrami'],
  },
  'mexico-city': {
    stays: [
      ['roma-norte', 4500],
      ['coyoacan', 3200],
    ],
    dishes: ['tacos-al-pastor', 'chilaquiles', 'churros'],
  },
  rio: {
    stays: [
      ['ipanema', 5500],
      ['santa-teresa', 3500],
    ],
    dishes: ['feijoada', 'acai', 'pao-de-queijo'],
  },
  cusco: {
    stays: [
      ['san-blas', 2600],
      ['ollantaytambo', 2400],
    ],
    dishes: ['lomo-saltado', 'quinoa-soup', 'chicha-morada'],
  },
  sydney: {
    stays: [
      ['surry-hills', 6500],
      ['manly', 6000],
    ],
    dishes: ['flat-white', 'meat-pie', 'barramundi'],
  },
  queenstown: {
    stays: [
      ['lakefront', 7500],
      ['arrowtown', 5500],
    ],
    dishes: ['fergburger', 'lamb', 'pavlova'],
  },
  positano: {
    stays: [
      ['center', 9500],
      ['praiano', 6000],
    ],
    dishes: ['delizia-limone', 'scialatielli', 'limoncello'],
  },
  hallstatt: {
    stays: [
      ['village', 6500],
      ['obertraun', 4000],
    ],
    dishes: ['reinanke', 'kaiserschmarrn', 'kasnocken'],
  },
  vienna: {
    stays: [
      ['neubau', 5500],
      ['leopoldstadt', 4200],
    ],
    dishes: ['schnitzel', 'sachertorte', 'melange'],
  },
  venice: {
    stays: [
      ['cannaregio', 6000],
      ['dorsoduro', 7000],
    ],
    dishes: ['cicchetti', 'sarde-in-saor', 'risotto-nero'],
  },
  santorini: {
    stays: [
      ['oia', 11000],
      ['perissa', 4000],
    ],
    dishes: ['fava', 'tomatokeftedes', 'assyrtiko'],
  },
  amsterdam: {
    stays: [
      ['jordaan', 8500],
      ['noord', 5500],
    ],
    dishes: ['stroopwafel', 'haring', 'rijsttafel'],
  },
  london: {
    stays: [
      ['south-bank', 9500],
      ['shoreditch', 7500],
    ],
    dishes: ['sunday-roast', 'afternoon-tea', 'salt-beef-bagel'],
  },
  interlaken: {
    stays: [
      ['center', 9000],
      ['lauterbrunnen', 8000],
    ],
    dishes: ['fondue', 'rosti', 'alplermagronen'],
  },
  budapest: {
    stays: [
      ['jewish-quarter', 3500],
      ['buda', 4200],
    ],
    dishes: ['gulyas', 'langos', 'kurtos'],
  },
  kyoto: {
    stays: [
      ['gion', 7000],
      ['kyoto-station', 4200],
    ],
    dishes: ['kaiseki', 'yudofu', 'matcha'],
  },
  seoul: {
    stays: [
      ['hongdae', 3500],
      ['bukchon', 4800],
    ],
    dishes: ['korean-bbq', 'bibimbap', 'tteokbokki'],
  },
  jaipur: {
    stays: [
      ['old-city', 2600],
      ['civil-lines', 2200],
    ],
    dishes: ['dal-baati', 'laal-maas', 'lassi'],
  },
  antalya: {
    stays: [
      ['kaleici', 3500],
      ['konyaalti', 3000],
    ],
    dishes: ['piyaz-antalya', 'sis-kofte', 'bergamot'],
  },
  trabzon: {
    stays: [
      ['ortahisar', 2300],
      ['uzungol', 2800],
    ],
    dishes: ['akcaabat-kofte', 'kuymak', 'laz-boregi'],
  },
  pamukkale: {
    stays: [
      ['village', 2200],
      ['karahayit', 2800],
    ],
    dishes: ['denizli-kebabi', 'zafer-gazozu', 'keskek-denizli'],
  },
  gaziantep: {
    stays: [
      ['bey', 2200],
      ['kale', 1900],
    ],
    dishes: ['baklava', 'beyran', 'katmer'],
  },
  sanliurfa: {
    stays: [
      ['old-town', 1900],
      ['halfeti', 2300],
    ],
    dishes: ['cig-kofte', 'urfa-kebabi', 'sillik'],
  },
  eskisehir: {
    stays: [
      ['odunpazari', 2200],
      ['adalar', 1900],
    ],
    dishes: ['ci-borek', 'balaban', 'met-helvasi'],
  },
  amasra: {
    stays: [
      ['kaleici', 2200],
      ['cakraz', 1800],
    ],
    dishes: ['amasra-salatasi', 'hamsi', 'pumpum'],
  },
  van: {
    stays: [
      ['center', 1900],
      ['edremit', 2300],
    ],
    dishes: ['van-kahvaltisi', 'inci-kefali', 'keledos'],
  },
  datca: {
    stays: [
      ['eski-datca', 4000],
      ['palamutbuku', 4500],
    ],
    dishes: ['badem', 'ot-kavurma', 'ahtapot'],
  },
  bursa: {
    stays: [
      ['cekirge', 2500],
      ['uludag', 5000],
    ],
    dishes: ['iskender', 'kestane-sekeri', 'inegol'],
  },
};
