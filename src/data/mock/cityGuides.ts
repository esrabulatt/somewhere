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
};
