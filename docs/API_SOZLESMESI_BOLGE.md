# API contract: region search, city guide and travel times

This document describes what the frontend expects from the backend for the region search, the city guide and getting around. The app shows no prices, so no price is asked for. The zod schemas in the frontend are the binding definition:

- `src/data/schemas/city.schema.ts`
- `src/data/schemas/preferences.schema.ts`
- `src/data/schemas/common.schema.ts`

## 1. New city fields (`City`)

| Field | Type | Required | Description |
|---|---|---|---|
| `destinationArea` | `"domestic" \| "balkans" \| "europe" \| "middle-east" \| "asia" \| "africa" \| "north-america" \| "south-america" \| "oceania"` | yes | The one group the city belongs to for the region filter. `domestic` = Türkiye, `europe` = Europe without the Balkans, `asia` = Asia without the Middle East. The mock catalogue has no city yet in `middle-east`, `africa`, the Americas or `oceania`; the globe shows those regions as "coming soon" until one arrives. |

Example:

```json
{ "id": "kas", "destinationArea": "domestic" }
```

## 2. Request: `POST /recommendations`

A new optional `filters` field is added. Unlike `preferences`, it does not affect scoring; it is a **limit** that is let go of only when nothing meets it (rule 4).

```json
{
  "selectedVibes": ["sea", "food"],
  "preferences": { "durationDays": 4 },
  "filters": { "areas": ["domestic", "balkans"] }
}
```

| Field | Type | Description |
|---|---|---|
| `filters.areas` | array of `destinationArea` values, no repeats | Missing or empty = all regions. |

## 3. Rules the backend should apply

1. **Region:** if `areas` is non-empty, return only cities whose `destinationArea` is in the list.
2. **Number of days** of the plan: `preferences.durationDays` → otherwise `city.recommendedDays.min` → otherwise **3**.
3. Rank the remaining cities as before, using vibes and preferences.
4. **A search never comes back empty.** If no city meets every limit, let go of them in this order and stop at the first step that finds a city: vibe threshold (`vibes`) → `areas` → `areas` + `vibes`. Every result carries what was let go in `relaxed` (`[]` for a full match), and the app tells the user. Such results also need these lines:

| When | List | Line |
|---|---|---|
| outside the chosen areas | `caveats` | `{ "key": "recommendations.caveat.outsideAreas", "params": {} }` |
| below the vibe threshold, with no strong or good vibe | `reasons` | `{ "key": "recommendations.why.closestMatch", "params": {} }` |

In the frontend, "Domestic / Abroad" are not separate fields: "Domestic" sends `areas: ["domestic"]`; "Abroad" sends every other area or a subset of them. The regions on the home screen are whole continents: "Europe" sends `["europe", "balkans"]`, "Asia" sends `["asia", "middle-east"]`, and their subregions send only their own area.

## 4. Removed fields

Everything about prices has been removed. If the backend sends these fields anyway, the frontend ignores them:

- `City.tripCost`, `City.budgetLevel` and `City.stays[].nightlyPrice`
- `Experience.priceLevel`
- `preferences.budget` and `filters.budgetAmount` in the request
- `estimate` in the results, and the lines `recommendations.why.withinBudget` and `recommendations.caveat.overBudget`

## 5. City guide fields (`City`)

The city page has "Where to stay" and "What to eat" sections. Both fields are optional; if one is missing or empty, its section is not shown.

| Field | Type | Required | Description |
|---|---|---|---|
| `stays` | array (at most 3) | no | Best areas to stay in, best first. Ids must not repeat. |
| `stays[].id` | kebab-case id | yes | Unique within the city. |
| `stays[].nameKey` | content key | yes | The area's name (e.g. `cities.kapadokya.stays.goreme.name`). |
| `stays[].conceptKey` | content key | yes | One sentence on what staying there is like. |
| `dishes` | array (at most 8) | no | Local foods and drinks worth trying, in the order to show them. Ids must not repeat. |
| `dishes[].id` | kebab-case id | yes | Unique within the city. |
| `dishes[].kind` | `food` or `drink` | yes | The city page shows the two in separate rows. |
| `dishes[].imageUrl` | https URL | no | A photo of that dish. Without one the card shows an icon. |
| `dishes[].nameKey` | content key | yes | The dish's name. |
| `dishes[].descriptionKey` | content key | yes | One sentence about the dish. |
| `restaurants` | array (at most 4) | no | Well-known places to eat and drink. Ids must not repeat. |
| `restaurants[].id` | kebab-case id | yes | Unique within the city. |
| `restaurants[].kind` | `restaurant`, `cafe`, `bakery` or `bar` | yes | Chooses the icon and the label. |
| `restaurants[].name` | text | yes | The place's own name; it is not translated. |
| `restaurants[].areaKey` | content key | yes | The district it is in. |
| `restaurants[].descriptionKey` | content key | yes | One sentence on what it is known for. No prices or opening hours. |
| `restaurants[].mapQuery` | text | yes | What the app searches for in the maps app (e.g. `Pandeli, İstanbul`). |

"Must see & do" uses the city's existing experiences: description and `durationMinutes`. It needs no new field.

Example:

```json
{
  "id": "kapadokya",
  "stays": [
    {
      "id": "goreme",
      "nameKey": "cities.kapadokya.stays.goreme.name",
      "conceptKey": "cities.kapadokya.stays.goreme.concept"
    }
  ],
  "dishes": [
    {
      "id": "testi-kebabi",
      "kind": "food",
      "nameKey": "cities.kapadokya.dishes.testi-kebabi.name",
      "descriptionKey": "cities.kapadokya.dishes.testi-kebabi.description"
    }
  ],
  "restaurants": [
    {
      "id": "dibek",
      "kind": "restaurant",
      "name": "Dibek",
      "areaKey": "cities.kapadokya.restaurants.dibek.area",
      "descriptionKey": "cities.kapadokya.restaurants.dibek.description",
      "mapQuery": "Dibek, Göreme, Nevşehir"
    }
  ]
}
```

## 6. Travel times

Between the stops of a day, and from the city centre to an experience, the app shows how long it takes on foot, by bike and by car. It works these out itself from `coordinates` (`src/features/travel/engine/`): the straight line, made longer for real streets, at a typical speed. They are estimates, and the app says so.

For the drives between the places of the smaller destinations the app has real road times instead (`src/data/mock/roadTimes.ts`, worked out once with OSRM from OpenStreetMap data), matched by exact `coordinates`. A place that is new or has moved falls back to the estimate. A routing service on the backend could replace both later.

A new optional field on `Route.days[].stops[]` and `Experience` says when a car does not get there:

| Field | Type | Description |
|---|---|---|
| `access` | `"foot" \| "boat" \| "rail" \| "cable-car"` | How the place is reached. `foot`: a pedestrian quarter or a trail; only the walking time is shown. The others: the app says "go by boat / train / cable car" instead of giving times. Missing means an ordinary road leads there. |

The reference implementation of the search rules, with tests, is in `src/features/recommendations/engine/` (`tripFilters.ts` and `rankCities.ts`).

## 7. Experiences on the home screen

The home screen offers eight experiences, in this order: `sea`, `nightlife`, `culture`, `nature`, `food`, `adventure`, `romantic`, `city-discovery` (`HOME_VIBE_IDS` in `src/shared/constants/config.ts`). `adventure` and `city-discovery` are new:

- `GET /vibes` should return both, with the same fields as the others.
- Every city needs a score (0-100) for both in `vibeScores`. A missing score counts as 0.

`wellness`, `shopping`, `local-life` and `photography` stay in the catalogue. They still describe cities, but users can no longer pick them, so requests never contain them.
