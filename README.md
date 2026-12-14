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
- **Design tokens** for colours, spacing, typography, radius and shadows live in `src/theme`. Components never contain magic values. A test checks that every text colour meets WCAG AA (4.5:1) and that outlines and indicators reach 3:1, in both themes.
- **Accessibility:** every touch target is at least 44pt, text scales with the system setting up to 1.6×, and an audit test (`src/lib/bootstrap/__tests__/a11yAudit.test.tsx`) renders every main screen in Turkish/light and English/dark, then checks that each control has an accessible name and that no untranslated key reaches the screen.
- **i18n**: every user-facing string comes from `src/i18n/locales/{tr,en}.json`. Turkish is the default.
- **Path alias:** `@/` points to `src/`. Relative imports may go up at most one level.

## App identity

- Name **Somewhere**, slug `somewhere`, scheme `somewhere://`.
- Bundle identifier and Android package: `com.somewhere.app`. Change them before the first store build; they cannot change after release.
- The icon, Android adaptive icon layers, favicon and splash images in `assets/` are a map pin drawn in the theme colours. The splash has its own image for dark mode.

## Photo credits

- `assets/images/landing-cover.jpg`: aerial photo of a palm-lined beach by [Saud Edum](https://unsplash.com/photos/green-palm-tree-beside-blue-body-of-water-Mk-iBDS4CS0) on Unsplash, used under the [Unsplash License](https://unsplash.com/license). Resized to 1290 px wide.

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
