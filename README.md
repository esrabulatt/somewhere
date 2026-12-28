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
- **Client state** (selections, settings, saved cities, routes and experiences, the chosen journey) lives in Zustand stores, persisted with AsyncStorage. Persisted data is validated with zod when it is restored.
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
│   │                    # cities, routes, experiences, favorites, settings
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
