# Somewhere: Nereye Gitsem?

> "Don't choose a destination. Choose how you want to feel."

Somewhere is a React Native and Expo app for iOS and Android. Instead of picking a city, the user picks the kind of experience they want (sea, history, food, nightlife and so on). The app then suggests destinations, explains why each one matches, and shows a day-by-day journey on a map.

The product guide is in [`docs/Somewhere_Frontend_Uygulama_Rehberi.pdf`](docs/Somewhere_Frontend_Uygulama_Rehberi.pdf), and the development rules are in [`docs/Somewhere_Gelistirme_Promptu.md`](docs/Somewhere_Gelistirme_Promptu.md). Where the two conflict, the PDF wins.

## Requirements

- macOS, Windows or Linux
- Node.js LTS through nvm. The version is pinned in `.nvmrc`.
- Watchman, recommended on macOS (`brew install watchman`)
- A device to run on:
  - **Expo Go** on a phone that is on the same Wi-Fi network (the default target), or
  - an iOS Simulator (needs Xcode) or an Android Emulator (needs Android Studio)

Do not install the global `expo-cli` package. The Expo CLI comes with the project and runs through `npx expo`.

## Setup

```bash
nvm install        # reads .nvmrc
nvm use
npm install        # also installs the Husky git hooks
npm start          # then scan the QR code with Expo Go
```

The project path must not contain a `?` character. Jest and the ESLint import resolver read `?` as the start of a query string and cut the path there.

## Scripts

| Script                  | What it does                                                 |
| ----------------------- | ------------------------------------------------------------ |
| `npm start`             | Starts the Expo dev server                                   |
| `npm run ios`           | Starts the dev server and opens the iOS Simulator            |
| `npm run android`       | Starts the dev server and opens the Android Emulator         |
| `npm run lint`          | Runs ESLint through `expo lint`                              |
| `npm run lint:fix`      | Runs ESLint and fixes what it can                            |
| `npm run format`        | Formats every file with Prettier                             |
| `npm run format:check`  | Checks formatting without writing any files                  |
| `npm run typecheck`     | Runs the TypeScript compiler without emitting output         |
| `npm test`              | Runs the Jest tests                                          |
| `npm run test:watch`    | Runs Jest in watch mode                                      |
| `npm run test:coverage` | Runs Jest with coverage (the build fails below 80% of lines) |
| `npm run doctor`        | Runs `expo-doctor`                                           |
| `npm run validate`      | Runs typecheck, lint, format check and coverage in order     |

Git hooks (Husky):

- **pre-commit:** `lint-staged` runs `eslint --fix` and `prettier --write` on the staged files.
- **pre-push:** `npm run typecheck && npm test`

## Architecture

- **Expo Router** for file-based navigation. The `src/app/` folder holds only thin route files. Each one reads its params and renders a screen from `src/features/*/screens`.
- **Navigation** (`src/lib/bootstrap`): a root stack with five tabs (Discover, Explore, Saved, My Journey, Profile), a `preferences` modal, the `city`, `route` and `experience` detail screens, and `+not-found`. Onboarding is shown once, gated with `Stack.Protected` on the persisted `hasSeenOnboarding` flag. Deep links stack on the tabs (`unstable_settings.anchor`). Paths are built only through `ROUTES` in `src/shared/constants`.
- **Feature modules** live in `src/features/<feature>`. A feature exposes its public API through `index.ts`. Other code may import only from that barrel, and ESLint enforces this.
- **Dependency direction:** `app → features → shared / theme / store / data / lib`. `shared/` never imports `features/`.
- **Server state** (destinations, details, journeys) goes through TanStack Query, behind a `DataRepository` interface. The MVP uses a `MockRepository`, and a real API repository can later replace it in one line.
- **Data layer** (`src/data`): zod schemas are the single source of the types (`z.infer`). The mock catalogue (`src/data/mock`) is validated with `datasetSchema` on first read, including every cross-reference between cities, routes and experiences. Records hold content keys, not text. The text lives in the `content` i18n namespace (`src/i18n/locales/content/{tr,en}.json`) and is read with `translateContent` / `useContentTranslation`. A test fails if any key is missing in either language. Query keys are defined in one place, `src/lib/queryKeys.ts`.
- **Membership** (`src/features/account`) is optional and runs in trial mode until there is a server: `TrialAuthClient` keeps members in memory and sends nothing. `IS_ACCOUNTS_ENABLED` hides it from released builds. The server's side is described in `docs/API_SOZLESMESI_UYELIK.md`.
- **Client state** (selections, settings, saved cities, routes and experiences, the chosen journey) lives in Zustand stores. All but the selections are persisted with AsyncStorage and validated with zod when restored; the search starts empty every time, and reloading the web page also returns to the home screen (`startAtHome`, run from `index.js` before the router).
- **Recommendation engine** (`src/features/recommendations/engine`): pure TypeScript only, with no React, React Native or store imports. It runs behind the repository, as a stand-in for the backend `POST /recommendations`. The UI only shows the `matchScore` and reasons it returns.
- **Maps** use `react-native-maps` through the shared `PlaceMap` component. It is bundled in Expo Go and needs no key there. iOS uses Apple Maps and needs no key. Android development and store builds need a Google Maps key: set `GOOGLE_MAPS_API_KEY` in the environment (for example in `.env`, which git ignores) and `app.config.js` adds it to the `react-native-maps` config plugin as `androidGoogleMapsApiKey`.
- **Motion and haptics:** animations run on the UI thread with Reanimated and respect the system "reduce motion" setting. Haptics go through `haptics` in `src/shared/utils` and fail silently on devices without them.
- **Performance:** the React Compiler is on (`experiments.reactCompiler` in `app.json`), and ESLint enforces its rules. List rows that receive callbacks are memoised and get stable props.
- **Design tokens** for colours, spacing, typography, radius and shadows live in `src/theme`. Components never contain magic values. The app is dark by default (navy with a coral accent); users can switch to light or follow the system, except on the home screen, which is always dark. A test checks that every text colour meets WCAG AA (4.5:1) and that outlines and indicators reach 3:1, in both themes.
- **Accessibility:** every touch target is at least 44pt, text scales with the system setting up to 1.6×, and an audit test (`src/lib/bootstrap/__tests__/a11yAudit.test.tsx`) renders every main screen in Turkish/light and English/dark, then checks that each control has an accessible name and that no untranslated key reaches the screen.
- **i18n**: every user-facing string comes from `src/i18n/locales/{tr,en}.json`. Turkish is the default.
- **Path alias:** `@/` points to `src/`. Relative imports may go up at most one level.

## App identity

- Name **Somewhere**, slug `somewhere`, scheme `somewhere://`.
- Bundle identifier and Android package: `com.somewhere.app`. Change them before the first store build; they cannot change after release.
- The icon, Android adaptive icon layers, favicon and splash images in `assets/` are a map pin drawn in the theme colours. The splash uses `splash-icon-dark.png` on the app's dark background.

## Photo credits

- `assets/images/landing-cover.jpg`: aerial photo of a palm-lined beach by [Saud Edum](https://unsplash.com/photos/green-palm-tree-beside-blue-body-of-water-Mk-iBDS4CS0) on Unsplash, used under the [Unsplash License](https://unsplash.com/license). Resized to 1290 px wide.
- `assets/images/globe/earth-day.jpg` and `earth-night.jpg`: the globe's surface, from NASA's Blue Marble and Earth at Night (NASA Earth Observatory, public domain). Resized to 1920 × 960 px.
- `assets/images/globe/planets/`: the small planets of the region picker, drawn from the same `earth-day.jpg`.

Experience cards (Discover) use these Unsplash photos, loaded from Unsplash's image CDN under the [Unsplash License](https://unsplash.com/license):

| Experience           | Photo                                                                                                                                                      |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sea and beach        | [Aerial shot of sea waves](https://unsplash.com/photos/aerial-shot-of-seawaves-lu5uhEAy2lI)                                                                |
| Nightlife            | [Outdoor restaurant with string lights](https://unsplash.com/photos/outdoor-restaurant-with-lighted-string-lights-b34NWlh8G_M)                             |
| History and culture  | [Cobblestone street with an arched doorway](https://unsplash.com/photos/a-cobblestone-street-with-an-arched-doorway-85x7XREre_w)                           |
| Nature and adventure | [River between mountains](https://unsplash.com/photos/aerial-photography-of-river-between-mountains-M1YdS0g8SRA)                                           |
| Food                 | [Market table filled with food](https://unsplash.com/photos/a-man-standing-in-front-of-a-table-filled-with-lots-of-food-iveyNHrXfMw)                       |
| Romantic getaway     | [Couple walking by the shore](https://unsplash.com/photos/photography-of-man-and-woman-holding-hands-each-other-while-walking-beside-seashore-99mN3NEGrMA) |
| Wellness             | [Woman in a hot tub](https://unsplash.com/photos/woman-in-hot-tub-ohhEOp05h4g)                                                                             |
| Shopping             | [Hanging lamps](https://unsplash.com/photos/red-and-blue-hanging-lamps-MGECz5HyK2Y)                                                                        |
| Local life           | [A glass of tea on a saucer](https://unsplash.com/photos/a-glass-of-tea-on-a-saucer-zaqre_FfxZQ)                                                           |
| Photography          | [Hot air balloons over a valley](https://unsplash.com/photos/a-group-of-hot-air-balloons-flying-over-a-valley-ygtKS8lyjb4)                                 |
| Adventure            | [Hot air balloons over a valley](https://unsplash.com/photos/a-group-of-hot-air-balloons-flying-over-a-valley-ygtKS8lyjb4)                                 |
| City discovery       | [Yellow tram](https://unsplash.com/photos/yellow-tram-on-street-in-lisbon-WXN9I67zIcc)                                                                     |

The city page's season and length-of-stay cards use these, chosen for the mood rather than the place:

| Card           | Photo                                                                                                                                                | Author                | Licence       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------- |
| Spring         | [Almond Blossom](https://commons.wikimedia.org/wiki/File:Almond_Blossom_%28Unsplash%29.jpg)                                                          | Dulcineia Dias        | CC0           |
| Summer         | [Umbrellas on Carolina Beach](https://commons.wikimedia.org/wiki/File:Umbrellas_on_Carolina_Beach.jpg)                                               | Sergiy Galyonkin      | CC BY-SA 4.0  |
| Autumn         | [Beilstein, Schmidbachtal](https://commons.wikimedia.org/wiki/File:Beilstein_-_Maad_-_Schmidbachtal_mit_altem_Feldweg_am_Nonnenwald_im_November.jpg) | Roman Eisele          | CC BY-SA 4.0  |
| Winter         | [Blue, White, and Evergreen](https://commons.wikimedia.org/wiki/File:Blue,_White,_and_Evergreen.jpg)                                                 | Peter Cooper Jr.      | CC0           |
| Length of stay | [Sheikh mountain, Somaliland](https://commons.wikimedia.org/wiki/File:Sheikh_mountain,_Somaliland.jpg)                                               | Abdifatah Y. Barwaaqo | Public domain |

City covers use these Unsplash photos, under the same licence:

| City       | Photo                                                                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kaş        | [Kaş harbour](https://unsplash.com/photos/a-city-next-to-a-body-of-water-ha1uMWqW6UA)                                                                |
| Bozcaada   | [Bozcaada castle](https://unsplash.com/photos/brown-concrete-castle-on-body-of-water-during-daytime-2cQT_f5wAVQ)                                     |
| Ayvalık    | [Cobblestone street with colourful houses](https://unsplash.com/photos/a-cobblestone-street-lined-with-colorful-buildings-bJFsPnL5EbY)               |
| Mardin     | [The old town on the hill](https://unsplash.com/photos/a-very-large-city-with-a-very-tall-hill-in-the-background-sNPolnulQ-c)                        |
| Safranbolu | [Houses on a hill](https://unsplash.com/photos/a-group-of-houses-on-a-hill-with-trees-in-the-background-ZE1FrNoOg24)                                 |
| İstanbul   | [Harbour at sunset](https://unsplash.com/photos/harbor-at-sunset-with-boats-and-a-pathway-_3057L7a_G4)                                               |
| Bodrum     | [Castle by the sea](https://unsplash.com/photos/ancient-stone-castle-with-a-minaret-by-the-sea-qrfg1IEuFdg)                                          |
| Ayder      | [Village among tall trees](https://unsplash.com/photos/aerial-photo-of-village-surrounded-by-tall-trees-B9YwOz2wNmY)                                 |
| Cappadocia | [Hot-air balloons over Cappadocia](https://unsplash.com/photos/hot-air-balloons-over-cappadocia-landscape-Os2AlMKA9aY)                               |
| Fethiye    | [Ölüdeniz from above](https://unsplash.com/photos/an-aerial-view-of-a-beach-and-a-body-of-water-sKUxh4OVkcE)                                         |
| Gökçeada   | [Village in the hills](https://unsplash.com/photos/a-village-in-the-middle-of-a-mountain-range-YVCIMJw7lPQ)                                          |
| İzmir      | [The clock tower](https://unsplash.com/photos/a-large-clock-tower-towering-over-a-city-4T9AXWrh8q8)                                                  |
| Kotor      | [The bay from above](https://unsplash.com/photos/aerial-view-of-city-near-body-of-water-during-daytime-_nupO8tu6sg)                                  |
| Sarajevo   | [Market stalls in the old bazaar](https://unsplash.com/photos/a-market-with-lots-of-items-on-display-5plZn0kLJnM)                                    |
| Lisbon     | [Yellow tram](https://unsplash.com/photos/yellow-tram-on-street-in-lisbon-WXN9I67zIcc)                                                               |
| Tbilisi    | [Cityscape with a golden-domed cathedral](https://unsplash.com/photos/tbilisi-cityscape-with-a-golden-domed-cathedral-and-distant-hills-ZYff8QBFcBc) |

Experiences use these photos of the places themselves, loaded from [Wikimedia Commons](https://commons.wikimedia.org/). CC BY and CC BY-SA ask for the author to be credited wherever the photo is shown: before a release, show these credits in the app or replace the photos.

| Experience                            | Photo                                                                                                                                                                                                                                                      | Author                                               | Licence       |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------- |
| Sea kayaking in Kekova                | [Sunken City Ruins in Kekova](https://commons.wikimedia.org/wiki/File:Sunken_City_Ruins_in_Kekova.jpg)                                                                                                                                                     | JamesDavidShoots                                     | CC BY-SA 4.0  |
| Kaputaş Beach                         | [Kaputaş Plajı (with D5100)](https://commons.wikimedia.org/wiki/File:Kaputa%C5%9F_Plaj%C4%B1_%28with_D5100%29.jpg)                                                                                                                                         | Alexander van Loon                                   | CC BY-SA 2.0  |
| Scuba diving in Kaş                   | [Mustafabaykal](https://commons.wikimedia.org/wiki/File:Mustafabaykal.jpg)                                                                                                                                                                                 | BelyAvc                                              | CC BY-SA 4.0  |
| An evening on Uzun Çarşı              | [2023-11-16 Kaş Old Town 4](https://commons.wikimedia.org/wiki/File:2023-11-16_Ka%C5%9F_Old_Town_4.jpg)                                                                                                                                                    | Alexkom000                                           | CC BY 4.0     |
| Wine tasting at the vineyards         | [Vineyard Road in Bozcaada - 2](https://commons.wikimedia.org/wiki/File:Vineyard_Road_in_Bozcaada_-_2.jpg)                                                                                                                                                 | Raicem                                               | CC BY-SA 4.0  |
| Ayazma Beach                          | [Bozcaada - panoramio (5)](https://commons.wikimedia.org/wiki/File:Bozcaada_-_panoramio_%285%29.jpg)                                                                                                                                                       | HALUK COMERTEL                                       | CC BY 3.0     |
| Sunset at Polente Lighthouse          | [Polente lighthouse in Bozcaada, under a wind turbine](https://commons.wikimedia.org/wiki/File:Polente_lighthouse_in_Bozcaada,_under_a_wind_turbine.jpg)                                                                                                   | Raicem                                               | CC0           |
| The castle and old streets            | [Çanakkale Bozcaada Kalesi](https://commons.wikimedia.org/wiki/File:%C3%87anakkale_Bozcaada_Kalesi.jpg)                                                                                                                                                    | Özge Hawking                                         | CC BY-SA 4.0  |
| The stone houses of Cunda             | [View from Cunda Island, Ayvalık](https://commons.wikimedia.org/wiki/File:View_from_Cunda_Island,_Ayval%C4%B1k.jpg)                                                                                                                                        | Maurice Flesier                                      | CC BY-SA 4.0  |
| Şeytan Sofrası                        | [Şeytan Sofrası'ndan Günbatımında Ayvalık Adaları Milli Parkı Görünümü](https://commons.wikimedia.org/wiki/File:%C5%9Eeytan_Sofras%C4%B1%27ndan_G%C3%BCnbat%C4%B1m%C4%B1nda_Ayval%C4%B1k_Adalar%C4%B1_Milli_Park%C4%B1_G%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg)   | Otemiz                                               | CC BY-SA 4.0  |
| Olive oil factory visit               | [Obrane oljke na mreži - Krkavče 2013-11](https://commons.wikimedia.org/wiki/File:Obrane_oljke_na_mre%C5%BEi_-_Krkav%C4%8De_2013-11.jpg)                                                                                                                   | Eleassar                                             | CC BY-SA 3.0  |
| Sarımsaklı Beach                      | [Sarımsaklı'da Mavinin 50 Tonu](https://commons.wikimedia.org/wiki/File:Sar%C4%B1msakl%C4%B1%27da_Mavinin_50_Tonu.jpg)                                                                                                                                     | Otemiz                                               | CC BY-SA 4.0  |
| The streets of old Mardin             | [Old Minarets of Mardin](https://commons.wikimedia.org/wiki/File:Old_Minarets_of_Mardin.jpg)                                                                                                                                                               | Mukaddes30                                           | CC BY-SA 4.0  |
| Deyrulzafaran Monastery               | [Mor Hananyo Monastery 12](https://commons.wikimedia.org/wiki/File:Mor_Hananyo_Monastery_12.jpg)                                                                                                                                                           | Izabela Miszczak                                     | CC BY-SA 4.0  |
| Mardin Bazaar                         | [Mardin - Bazaar 2348](https://commons.wikimedia.org/wiki/File:Mardin_-_Bazaar_2348.jpg)                                                                                                                                                                   | Dosseman                                             | CC BY-SA 4.0  |
| Mardin cuisine                        | [Mardin landscape](https://commons.wikimedia.org/wiki/File:Mardin_landscape.jpg)                                                                                                                                                                           | Nóra Bartóki-Gönczy                                  | CC BY-SA 4.0  |
| The mansions of Safranbolu            | [Safranbolu Evleri 2014-8](https://commons.wikimedia.org/wiki/File:Safranbolu_Evleri_2014-8.jpg)                                                                                                                                                           | Hamdigumus                                           | CC0           |
| Crystal Glass Terrace                 | [Aqueduc Incekaya, Safranbolu](https://commons.wikimedia.org/wiki/File:Aqueduc_Incekaya,_Safranbolu.jpg)                                                                                                                                                   | Damien Halleux Radermecker                           | CC BY-SA 2.0  |
| The Arasta Bazaar and Turkish delight | [Arasta henüz açılmamış, Safranbolu 2014](https://commons.wikimedia.org/wiki/File:Arasta_hen%C3%BCz_a%C3%A7%C4%B1lmam%C4%B1%C5%9F,_Safranbolu_2014.jpg)                                                                                                    | Hamdigumus                                           | CC0           |
| Cinci Hamam                           | [Safranbolu Cinci hamam in 2006 8316](https://commons.wikimedia.org/wiki/File:Safranbolu_Cinci_hamam_in_2006_8316.jpg)                                                                                                                                     | Dosseman                                             | CC BY-SA 4.0  |
| Kadıköy Market                        | [Istanbul - Kadıköy (55107618018)](https://commons.wikimedia.org/wiki/File:Istanbul_-_Kad%C4%B1k%C3%B6y_%2855107618018%29.jpg)                                                                                                                             | Jorge Franganillo                                    | CC BY 4.0     |
| Crossing by ferry                     | [Bosphorus, Istanbul (P1100293)](https://commons.wikimedia.org/wiki/File:Bosphorus,_Istanbul_%28P1100293%29.jpg)                                                                                                                                           | Matti Blume                                          | CC BY-SA 4.0  |
| A night in Beyoğlu                    | [Istanbul Galata Tower IMG 7475 1800](https://commons.wikimedia.org/wiki/File:Istanbul_Galata_Tower_IMG_7475_1800.jpg)                                                                                                                                     | Alexxx1979                                           | CC BY-SA 3.0  |
| A historic hammam                     | [Bath of Roxelane Istanbul 2007 001](https://commons.wikimedia.org/wiki/File:Bath_of_Roxelane_Istanbul_2007_001.jpg)                                                                                                                                       | Gryffindor                                           | Public domain |
| Galata Tower and around               | [Istanbul Galata Tower IMG 8211 1920](https://commons.wikimedia.org/wiki/File:Istanbul_Galata_Tower_IMG_8211_1920.jpg)                                                                                                                                     | Alexxx1979                                           | CC BY-SA 4.0  |
| Bodrum Castle                         | [Bodrum Castle (2017)](https://commons.wikimedia.org/wiki/File:Bodrum_Castle_%282017%29.jpg)                                                                                                                                                               | Serhio Magpie                                        | CC BY 4.0     |
| Bar Street                            | [VICTORIA'S TANITIM PHOTO 2013 - panoramio (7)](https://commons.wikimedia.org/wiki/File:VICTORIA%27S_TANITIM_PHOTO_2013_-_panoramio_%287%29.jpg)                                                                                                           | ILIE TROHIN                                          | CC BY 3.0     |
| Cove-hopping boat trip                | [Bodrum 03](https://commons.wikimedia.org/wiki/File:Bodrum_03.jpg)                                                                                                                                                                                         | Chris Mitchell                                       | CC BY-SA 4.0  |
| Sunset in Gümüşlük                    | [Gümüşlük, Bodrum 2](https://commons.wikimedia.org/wiki/File:G%C3%BCm%C3%BC%C5%9Fl%C3%BCk,_Bodrum_2.jpg)                                                                                                                                                   | Koray                                                | CC BY-SA 4.0  |
| Walking the Huser Plateau             | [Ayder yaylası - panoramio](https://commons.wikimedia.org/wiki/File:Ayder_yaylas%C4%B1_-_panoramio.jpg)                                                                                                                                                    | hüseyin yeşil                                        | CC BY 3.0     |
| Ayder hot springs                     | [Ayder doga teras](https://commons.wikimedia.org/wiki/File:Ayder_doga_teras.png)                                                                                                                                                                           | RizeAyder                                            | CC0           |
| Trekking towards the Kaçkar Mountains | [KackarDagi fromNorth hory](https://commons.wikimedia.org/wiki/File:KackarDagi_fromNorth_hory.jpg)                                                                                                                                                         | Wikimol                                              | CC BY-SA 2.5  |
| Muhlama and a highland breakfast      | [Arhavi Muhlaması](https://commons.wikimedia.org/wiki/File:Arhavi_Muhlamas%C4%B1.jpg)                                                                                                                                                                      | Onerhoca                                             | CC BY 4.0     |
| Sunrise balloon flight                | [Hot air balloon start in Cappadocia 2014](https://commons.wikimedia.org/wiki/File:Hot_air_balloon_start_in_Cappadocia_2014.jpg)                                                                                                                           | Wolfgang Moroder                                     | CC BY-SA 3.0  |
| Göreme Open-Air Museum                | [Göreme Open Air Museum 01](https://commons.wikimedia.org/wiki/File:G%C3%B6reme_Open_Air_Museum_01.jpg)                                                                                                                                                    | Bernard Gagnon                                       | CC BY-SA 3.0  |
| Sunset hike in the Red Valley         | [Cappadocia Aerial View Landscape](https://commons.wikimedia.org/wiki/File:Cappadocia_Aerial_View_Landscape.jpg)                                                                                                                                           | Benh LIEU SONG (Flickr)                              | CC BY-SA 4.0  |
| Pottery workshop in Avanos            | [In a pottery workshop in Avanos, Cappadocia, Turkey, May, 2015-1](https://commons.wikimedia.org/wiki/File:In_a_pottery_workshop_in_Avanos,_Cappadocia,_Turkey,_May,_2015-1.jpg)                                                                           | Alexey Komarov                                       | CC BY-SA 4.0  |
| Derinkuyu Underground City            | [Derinkuyu Underground City](https://commons.wikimedia.org/wiki/File:Derinkuyu_Underground_City.JPG)                                                                                                                                                       | Bjørn Christian Tørrissen                            | CC BY-SA 3.0  |
| Paragliding over Ölüdeniz             | [Paragliding over Ölüdeniz Beach - 2014.10 - panoramio](https://commons.wikimedia.org/wiki/File:Paragliding_over_%C3%96l%C3%BCdeniz_Beach_-_2014.10_-_panoramio.jpg)                                                                                       | rheins                                               | CC BY 3.0     |
| Butterfly Valley                      | [KelebeklerVadisi](https://commons.wikimedia.org/wiki/File:KelebeklerVadisi.jpg)                                                                                                                                                                           | Azaphiel                                             | CC BY-SA 4.0  |
| A stage of the Lycian Way             | [Ликийская тропа около Олюдениза](https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B8%D0%BA%D0%B8%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D1%82%D1%80%D0%BE%D0%BF%D0%B0_%D0%BE%D0%BA%D0%BE%D0%BB%D0%BE_%D0%9E%D0%BB%D1%8E%D0%B4%D0%B5%D0%BD%D0%B8%D0%B7%D0%B0.jpg) | Exelentz                                             | CC BY-SA 4.0  |
| Fethiye Fish Market                   | [Oludeniz- by A shamlou (9)](https://commons.wikimedia.org/wiki/File:Oludeniz-_by_A_shamlou_%289%29.JPG)                                                                                                                                                   | شاملو                                                | CC BY-SA 4.0  |
| Zeytinli Village                      | [Gökçeada Zeytinliköy - panoramio](https://commons.wikimedia.org/wiki/File:G%C3%B6k%C3%A7eada_Zeytinlik%C3%B6y_-_panoramio.jpg)                                                                                                                            | Aziz Akbiyik                                         | CC BY-SA 3.0  |
| Aydıncık and the Salt Lake            | [20100524 Kardamos beach Imbros Gökçeada Turkey](https://commons.wikimedia.org/wiki/File:20100524_Kardamos_beach_Imbros_G%C3%B6k%C3%A7eada_Turkey.jpg)                                                                                                     | Ggia                                                 | CC BY-SA 3.0  |
| An evening in Kaleköy                 | [Çanakkale Gökçeada Kaleköy 2019 Ağustos 3](https://commons.wikimedia.org/wiki/File:%C3%87anakkale_G%C3%B6k%C3%A7eada_Kalek%C3%B6y_2019_A%C4%9Fustos_3.jpg)                                                                                                | Biologicalkitty88                                    | CC BY-SA 4.0  |
| Organic village breakfast             | [Turkish Breakfast Spread](https://commons.wikimedia.org/wiki/File:Turkish_Breakfast_Spread.jpg)                                                                                                                                                           | Glassmug29                                           | CC BY-SA 4.0  |
| Getting lost in Kemeraltı             | [Izmir Kemeraltı Çarşısı 5906](https://commons.wikimedia.org/wiki/File:Izmir_Kemeralt%C4%B1_%C3%87ar%C5%9F%C4%B1s%C4%B1_5906.jpg)                                                                                                                          | Dosseman                                             | CC BY-SA 4.0  |
| Sunset on the Kordon                  | [Kantar Karakolu ve İzmir Körfezi - panoramio](https://commons.wikimedia.org/wiki/File:Kantar_Karakolu_ve_%C4%B0zmir_K%C3%B6rfezi_-_panoramio.jpg)                                                                                                         | Mehmed Ali                                           | CC BY-SA 3.0  |
| A night in Alsancak                   | [Alsancak'ta bir bar](https://commons.wikimedia.org/wiki/File:Alsancak%27ta_bir_bar.jpg)                                                                                                                                                                   | Scott Dexter                                         | CC BY-SA 2.0  |
| The Urla wine route                   | [Sadebağ Vineyard](https://commons.wikimedia.org/wiki/File:Sadeba%C4%9F_Vineyard.jpg)                                                                                                                                                                      | CevatKaraman                                         | CC0           |
| Kotor Old Town                        | [Kotor Old Town (54572042252)](https://commons.wikimedia.org/wiki/File:Kotor_Old_Town_%2854572042252%29.jpg)                                                                                                                                               | Jocelyn Erskine-Kellie from London, UK               | CC BY-SA 2.0  |
| Climbing to the fortress              | [Kotor old town 3](https://commons.wikimedia.org/wiki/File:Kotor_old_town_3.JPG)                                                                                                                                                                           | Gzzz                                                 | CC BY-SA 4.0  |
| Boat trip around the bay              | [Boka Kotorska - boat Vesna II](https://commons.wikimedia.org/wiki/File:Boka_Kotorska_-_boat_Vesna_II.JPG)                                                                                                                                                 | Pudelek (Marcin Szala)                               | CC BY-SA 3.0  |
| Perast and Our Lady of the Rocks      | [Our Lady of the Rocks Montenegro](https://commons.wikimedia.org/wiki/File:Our_Lady_of_the_Rocks_Montenegro.jpg)                                                                                                                                           | Desemeus                                             | CC BY-SA 4.0  |
| Baščaršija                            | [Sebilj at Baščaršija (55019540284)](https://commons.wikimedia.org/wiki/File:Sebilj_at_Ba%C5%A1%C4%8Dar%C5%A1ija_%2855019540284%29.jpg)                                                                                                                    | Filip Maljković/User:Dungodung from Belgrade, Serbia | CC BY-SA 4.0  |
| Bosnian coffee                        | [Bosnian coffee (13926468997)](https://commons.wikimedia.org/wiki/File:Bosnian_coffee_%2813926468997%29.jpg)                                                                                                                                               | Michał Huniewicz                                     | CC BY 2.0     |
| Yellow Fortress                       | [Sarajevo sunset (14083023776)](https://commons.wikimedia.org/wiki/File:Sarajevo_sunset_%2814083023776%29.jpg)                                                                                                                                             | Michał Huniewicz                                     | CC BY 2.0     |
| Tunnel of Hope                        | [Sarajevo tunnel museum](https://commons.wikimedia.org/wiki/File:Sarajevo_tunnel_museum.jpg)                                                                                                                                                               | Baumi                                                | CC BY-SA 3.0  |
| Alfama                                | [Alfama, Lisboa - 2010-09-09](https://commons.wikimedia.org/wiki/File:Alfama,_Lisboa_-_2010-09-09.jpg)                                                                                                                                                     | dirk.olbertz                                         | CC BY 2.0     |
| Tram 28                               | [Tram 28 at Largo de Santa Luzia in Lisbon, 20250606 1958 0419](https://commons.wikimedia.org/wiki/File:Tram_28_at_Largo_de_Santa_Luzia_in_Lisbon,_20250606_1958_0419.jpg)                                                                                 | Jakub Hałun                                          | CC BY 4.0     |
| Belém                                 | [Lisbon Torre de Belém BW 2018-10-03 16-33-21](https://commons.wikimedia.org/wiki/File:Lisbon_Torre_de_Bel%C3%A9m_BW_2018-10-03_16-33-21.jpg)                                                                                                              | Berthold Werner                                      | CC BY-SA 4.0  |
| Fado night                            | [Fábia Rebordão - Fados - 160421-7551-jikatu (26507013141)](https://commons.wikimedia.org/wiki/File:F%C3%A1bia_Rebord%C3%A3o_-_Fados_-_160421-7551-jikatu_%2826507013141%29.jpg)                                                                           | Jimmy Baikovicius from Montevideo, Uruguay           | CC BY-SA 2.0  |
| Old Tbilisi                           | [Balconies in Old Tbilisi at night](https://commons.wikimedia.org/wiki/File:Balconies_in_Old_Tbilisi_at_night.jpg)                                                                                                                                         | Thomas Depenbusch                                    | CC BY 2.0     |
| Sulphur baths                         | [2014 Tbilisi, Łaźnie siarkowe w Abanotubani (23)](https://commons.wikimedia.org/wiki/File:2014_Tbilisi,_%C5%81a%C5%BAnie_siarkowe_w_Abanotubani_%2823%29.jpg)                                                                                             | Marcin Konsek                                        | CC BY-SA 4.0  |
| Georgian feast                        | [Tbilisi, Khachapuri and khinkali, Georgian traditional food, Georgia](https://commons.wikimedia.org/wiki/File:Tbilisi,_Khachapuri_and_khinkali,_Georgian_traditional_food,_Georgia.jpg)                                                                   | Vyacheslav Argenberg                                 | CC BY 4.0     |
| Narikala Fortress                     | [Narikala Fortress and Abanotubani neighborhood, Tbilisi -2](https://commons.wikimedia.org/wiki/File:Narikala_Fortress_and_Abanotubani_neighborhood,_Tbilisi_-2.jpg)                                                                                       | Saba Lomidze                                         | CC BY 4.0     |

## Manual accessibility check

Automated tests cannot replace a screen reader. Before a release, go through the main flow with VoiceOver (iOS) and TalkBack (Android):

1. Onboarding: pages are announced, "Skip" and "Next" are reachable.
2. Discover: each vibe card reads its name and selected state with its priority; a fourth pick explains the limit.
3. Preferences → Explore: each result reads the city, place and match percentage.
4. City, route and experience details: the back and save buttons are announced, day tabs and timeline stops read in order.
5. Repeat with the largest system text size and with dark mode on.

## Folder structure

```
somewhere/
├── src/
│   ├── app/             # Expo Router route files only
│   ├── features/        # onboarding, vibes, preferences, recommendations,
│   │                    # cities, routes, experiences, favorites, settings, account
│   ├── shared/
│   │   ├── ui/          # design system components
│   │   ├── hooks/
│   │   ├── utils/       # pure functions
│   │   ├── constants/
│   │   └── types/
│   ├── theme/           # tokens + ThemeProvider
│   ├── store/           # Zustand stores + storage adapter
│   ├── data/            # mock data, zod schemas, repository
│   ├── lib/             # queryClient, i18n setup
│   └── i18n/locales/    # tr.json, en.json
├── assets/              # images, fonts
├── docs/                # product guide, rules, decision records
├── .husky/              # git hooks
├── eslint.config.js
├── jest.config.js
└── tsconfig.json
```
