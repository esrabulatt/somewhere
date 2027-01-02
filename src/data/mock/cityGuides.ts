export type CityGuide = { stays: string[]; foods: string[]; drinks: string[] };

/**
 * Where to stay, what to eat and what to drink in each mock city, as ids. The text lives in
 * the content locale files under `cities.<id>.stays` and `cities.<id>.dishes`.
 */
export const CITY_GUIDES: Record<string, CityGuide> = {
  kas: {
    stays: ['center', 'peninsula'],
    foods: ['hibes', 'piyaz', 'seafood'],
    drinks: ['orange-juice', 'sage-tea'],
  },
  bozcaada: {
    stays: ['village', 'vineyards'],
    foods: ['tomato-jam', 'kum-kurabiyesi', 'vine-leaf-sardines'],
    drinks: ['wine', 'poppy-sherbet'],
  },
  ayvalik: {
    stays: ['old-town', 'cunda'],
    foods: ['toast', 'lor-tatlisi', 'olive-oil'],
    drinks: ['koruk', 'mastic-coffee'],
  },
  mardin: {
    stays: ['old-mardin', 'midyat'],
    foods: ['kaburga', 'ikbebet', 'sembusek'],
    drinks: ['mirra', 'syriac-wine'],
  },
  safranbolu: {
    stays: ['carsi', 'baglar'],
    foods: ['lokum', 'bukme', 'kuyu-kebabi'],
    drinks: ['saffron-tea', 'baglar-soda'],
  },
  istanbul: {
    stays: ['moda', 'galata'],
    foods: ['balik-ekmek', 'midye', 'meze'],
    drinks: ['boza', 'salep'],
  },
  bodrum: {
    stays: ['center', 'gumusluk'],
    foods: ['cokertme', 'mandarin', 'borulce'],
    drinks: ['mandarin-soda', 'raki'],
  },
  ayder: {
    stays: ['plateau', 'firtina'],
    foods: ['muhlama', 'hamsili-pilav', 'laz-boregi'],
    drinks: ['rize-tea', 'ayran'],
  },
  kapadokya: {
    stays: ['goreme', 'uchisar'],
    foods: ['testi-kebabi', 'manti', 'pastirma'],
    drinks: ['wine', 'sand-coffee'],
  },
  fethiye: {
    stays: ['oludeniz', 'paspatur'],
    foods: ['fish-market', 'gozleme', 'shrimp-casserole'],
    drinks: ['pomegranate-juice', 'sage-tea'],
  },
  gokceada: {
    stays: ['villages', 'kalekoy'],
    foods: ['cheese', 'octopus', 'cicirya'],
    drinks: ['dibek', 'island-wine'],
  },
  izmir: {
    stays: ['alsancak', 'konak'],
    foods: ['boyoz', 'kumru', 'gevrek'],
    drinks: ['subye', 'cup-coffee'],
  },
  kotor: {
    stays: ['old-town', 'dobrota'],
    foods: ['prsut', 'black-risotto', 'buzara'],
    drinks: ['rakija', 'vranac'],
  },
  sarajevo: {
    stays: ['bascarsija', 'center'],
    foods: ['cevapi', 'burek', 'begova'],
    drinks: ['coffee', 'sarajevsko'],
  },
  lisbon: {
    stays: ['baixa', 'alfama'],
    foods: ['pastel', 'bacalhau', 'bifana'],
    drinks: ['ginjinha', 'vinho-verde'],
  },
  tbilisi: {
    stays: ['old-tbilisi', 'sololaki'],
    foods: ['khachapuri', 'khinkali', 'churchkhela'],
    drinks: ['qvevri-wine', 'lagidze'],
  },
  rome: {
    stays: ['monti', 'trastevere'],
    foods: ['carbonara', 'suppli', 'maritozzo'],
    drinks: ['espresso', 'frascati'],
  },
  barcelona: {
    stays: ['el-born', 'gracia'],
    foods: ['pa-amb-tomaquet', 'fideua', 'crema-catalana'],
    drinks: ['vermut', 'orxata'],
  },
  paris: {
    stays: ['marais', 'montmartre'],
    foods: ['croissant', 'onion-soup', 'macaron'],
    drinks: ['hot-chocolate', 'cafe-creme'],
  },
  prague: {
    stays: ['mala-strana', 'vinohrady'],
    foods: ['svickova', 'goulash', 'chlebicky'],
    drinks: ['pilsner', 'kofola'],
  },
  ohrid: {
    stays: ['old-town', 'sveti-stefan'],
    foods: ['tavce-gravce', 'ajvar', 'gjomleze'],
    drinks: ['boza', 'vranec'],
  },
  dubai: {
    stays: ['marina', 'deira'],
    foods: ['machboos', 'luqaimat', 'shawarma'],
    drinks: ['karak', 'gahwa'],
  },
  petra: {
    stays: ['wadi-musa', 'wadi-rum'],
    foods: ['mansaf', 'zarb', 'maqluba'],
    drinks: ['bedouin-tea', 'cardamom-coffee'],
  },
  marrakech: {
    stays: ['medina', 'gueliz'],
    foods: ['tagine', 'tanjia', 'pastilla'],
    drinks: ['mint-tea', 'orange-juice'],
  },
  cairo: {
    stays: ['zamalek', 'giza'],
    foods: ['koshari', 'ful', 'molokhia'],
    drinks: ['karkadeh', 'sugarcane'],
  },
  'cape-town': {
    stays: ['sea-point', 'gardens'],
    foods: ['bobotie', 'bunny-chow', 'malva'],
    drinks: ['rooibos', 'pinotage'],
  },
  tokyo: {
    stays: ['asakusa', 'shinjuku'],
    foods: ['ramen', 'sushi', 'monjayaki'],
    drinks: ['sake', 'hoppy'],
  },
  bangkok: {
    stays: ['riverside', 'ari'],
    foods: ['pad-thai', 'boat-noodles', 'mango-sticky-rice'],
    drinks: ['thai-tea', 'coconut'],
  },
  bali: {
    stays: ['ubud', 'sanur'],
    foods: ['nasi-campur', 'babi-guling', 'sate-lilit'],
    drinks: ['jamu', 'young-coconut'],
  },
  'new-york': {
    stays: ['lower-east', 'long-island-city'],
    foods: ['pizza-slice', 'bagel', 'pastrami'],
    drinks: ['egg-cream', 'manhattan'],
  },
  'mexico-city': {
    stays: ['roma-norte', 'coyoacan'],
    foods: ['tacos-al-pastor', 'chilaquiles', 'churros'],
    drinks: ['aguas-frescas', 'pulque'],
  },
  rio: {
    stays: ['ipanema', 'santa-teresa'],
    foods: ['feijoada', 'acai', 'pao-de-queijo'],
    drinks: ['caipirinha', 'mate'],
  },
  cusco: {
    stays: ['san-blas', 'ollantaytambo'],
    foods: ['lomo-saltado', 'quinoa-soup', 'choclo'],
    drinks: ['chicha-morada', 'coca-tea'],
  },
  sydney: {
    stays: ['surry-hills', 'manly'],
    foods: ['meat-pie', 'barramundi', 'lamington'],
    drinks: ['flat-white', 'lemon-lime-bitters'],
  },
  queenstown: {
    stays: ['lakefront', 'arrowtown'],
    foods: ['fergburger', 'lamb', 'pavlova'],
    drinks: ['pinot-noir', 'lp'],
  },
  positano: {
    stays: ['center', 'praiano'],
    foods: ['delizia-limone', 'scialatielli', 'vongole'],
    drinks: ['limoncello', 'lemon-granita'],
  },
  hallstatt: {
    stays: ['village', 'obertraun'],
    foods: ['reinanke', 'kaiserschmarrn', 'kasnocken'],
    drinks: ['almdudler', 'zirbenschnaps'],
  },
  vienna: {
    stays: ['neubau', 'leopoldstadt'],
    foods: ['schnitzel', 'sachertorte', 'apfelstrudel'],
    drinks: ['melange', 'gemischter-satz'],
  },
  venice: {
    stays: ['cannaregio', 'dorsoduro'],
    foods: ['cicchetti', 'sarde-in-saor', 'risotto-nero'],
    drinks: ['spritz', 'bellini'],
  },
  santorini: {
    stays: ['oia', 'perissa'],
    foods: ['fava', 'tomatokeftedes', 'octopus'],
    drinks: ['assyrtiko', 'vinsanto'],
  },
  amsterdam: {
    stays: ['jordaan', 'noord'],
    foods: ['stroopwafel', 'haring', 'rijsttafel'],
    drinks: ['jenever', 'mint-tea'],
  },
  london: {
    stays: ['south-bank', 'shoreditch'],
    foods: ['sunday-roast', 'afternoon-tea', 'salt-beef-bagel'],
    drinks: ['ale', 'pimms'],
  },
  interlaken: {
    stays: ['center', 'lauterbrunnen'],
    foods: ['fondue', 'rosti', 'alplermagronen'],
    drinks: ['rivella', 'ovomaltine'],
  },
  budapest: {
    stays: ['jewish-quarter', 'buda'],
    foods: ['gulyas', 'langos', 'kurtos'],
    drinks: ['froccs', 'palinka'],
  },
  kyoto: {
    stays: ['gion', 'kyoto-station'],
    foods: ['kaiseki', 'yudofu', 'matcha'],
    drinks: ['uji-tea', 'fushimi-sake'],
  },
  seoul: {
    stays: ['hongdae', 'bukchon'],
    foods: ['korean-bbq', 'bibimbap', 'tteokbokki'],
    drinks: ['makgeolli', 'sikhye'],
  },
  jaipur: {
    stays: ['old-city', 'civil-lines'],
    foods: ['dal-baati', 'laal-maas', 'pyaaz-kachori'],
    drinks: ['lassi', 'masala-chai'],
  },
  antalya: {
    stays: ['kaleici', 'konyaalti'],
    foods: ['piyaz-antalya', 'sis-kofte', 'bergamot'],
    drinks: ['orange-juice', 'pomegranate-juice'],
  },
  trabzon: {
    stays: ['ortahisar', 'uzungol'],
    foods: ['akcaabat-kofte', 'kuymak', 'laz-boregi'],
    drinks: ['tea', 'ayran'],
  },
  pamukkale: {
    stays: ['village', 'karahayit'],
    foods: ['denizli-kebabi', 'keskek-denizli', 'leblebi'],
    drinks: ['zafer-gazozu', 'cal-wine'],
  },
  gaziantep: {
    stays: ['bey', 'kale'],
    foods: ['baklava', 'beyran', 'katmer'],
    drinks: ['menengic', 'licorice'],
  },
  sanliurfa: {
    stays: ['old-town', 'halfeti'],
    foods: ['cig-kofte', 'urfa-kebabi', 'sillik'],
    drinks: ['mirra', 'licorice'],
  },
  eskisehir: {
    stays: ['odunpazari', 'adalar'],
    foods: ['ci-borek', 'balaban', 'met-helvasi'],
    drinks: ['boza', 'ayran'],
  },
  amasra: {
    stays: ['kaleici', 'cakraz'],
    foods: ['amasra-salatasi', 'hamsi', 'pumpum'],
    drinks: ['linden-tea', 'turkish-coffee'],
  },
  van: {
    stays: ['center', 'edremit'],
    foods: ['van-kahvaltisi', 'inci-kefali', 'keledos'],
    drinks: ['tea', 'ayran'],
  },
  datca: {
    stays: ['eski-datca', 'palamutbuku'],
    foods: ['badem', 'ot-kavurma', 'ahtapot'],
    drinks: ['almond-milk', 'local-wine'],
  },
  bursa: {
    stays: ['cekirge', 'uludag'],
    foods: ['iskender', 'kestane-sekeri', 'inegol'],
    drinks: ['sira', 'uludag-soda'],
  },
  porto: {
    stays: ['ribeira', 'cedofeita'],
    foods: ['francesinha', 'caldo-verde', 'tripas'],
    drinks: ['port', 'super-bock'],
  },
  florence: {
    stays: ['santa-croce', 'oltrarno'],
    foods: ['bistecca', 'lampredotto', 'ribollita'],
    drinks: ['chianti', 'negroni'],
  },
  seville: {
    stays: ['santa-cruz', 'triana'],
    foods: ['salmorejo', 'espinacas', 'pescaito'],
    drinks: ['tinto-de-verano', 'manzanilla'],
  },
  nice: {
    stays: ['old-town', 'port'],
    foods: ['socca', 'pissaladiere', 'pan-bagnat'],
    drinks: ['rose', 'pastis'],
  },
  athens: {
    stays: ['plaka', 'koukaki'],
    foods: ['souvlaki', 'koulouri', 'moussaka'],
    drinks: ['freddo', 'ouzo'],
  },
  mostar: {
    stays: ['old-town', 'blagaj'],
    foods: ['cevapi', 'japrak', 'trout'],
    drinks: ['coffee', 'zilavka'],
  },
  edinburgh: {
    stays: ['old-town', 'stockbridge'],
    foods: ['haggis', 'cullen-skink', 'shortbread'],
    drinks: ['whisky', 'irn-bru'],
  },
  osaka: {
    stays: ['namba', 'nakazakicho'],
    foods: ['takoyaki', 'okonomiyaki', 'kushikatsu'],
    drinks: ['mixed-juice', 'highball'],
  },
  'chiang-mai': {
    stays: ['old-city', 'nimman'],
    foods: ['khao-soi', 'nam-phrik-num', 'mango-sticky-rice'],
    drinks: ['thai-tea', 'hill-coffee'],
  },
  luxor: {
    stays: ['east-bank', 'west-bank'],
    foods: ['taameya', 'hamam-mahshi', 'fatta'],
    drinks: ['karkadeh', 'sugarcane'],
  },
  'san-francisco': {
    stays: ['north-beach', 'mission'],
    foods: ['burrito', 'clam-chowder', 'dungeness-crab'],
    drinks: ['irish-coffee', 'steam-beer'],
  },
  batumi: {
    stays: ['old-town', 'gonio'],
    foods: ['adjaruli', 'borano', 'sinori'],
    drinks: ['tarkhuna', 'sand-coffee'],
  },
};
