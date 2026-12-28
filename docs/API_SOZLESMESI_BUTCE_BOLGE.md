# API contract: budget and region search

This document describes what the frontend expects from the backend for budget and region search. The zod schemas in the frontend are the binding definition:

- `src/data/schemas/city.schema.ts`
- `src/data/schemas/preferences.schema.ts`
- `src/data/schemas/common.schema.ts`

## 1. New city fields (`City`)

| Field | Type | Required | Description |
|---|---|---|---|
| `destinationArea` | `"domestic" \| "balkans" \| "europe" \| "middle-east" \| "asia" \| "africa" \| "north-america" \| "south-america" \| "oceania"` | yes | The one group the city belongs to for the region filter. `domestic` = Türkiye, `europe` = Europe without the Balkans, `asia` = Asia without the Middle East. The mock catalogue has no city yet in `middle-east`, `africa`, the Americas or `oceania`; the globe shows those regions as "coming soon" until one arrives. |
| `tripCost` | object | no | Estimated **whole trip cost per person**. If missing, the price is treated as unknown. |
| `tripCost.currency` | `"TRY"` | yes | Only Turkish lira for now. |
| `tripCost.travelPerPerson` | integer ≥ 0 | yes | Return journey (from the departure city, or a typical one). |
| `tripCost.dailyPerPerson` | integer > 0 | yes | Daily accommodation, food and local spending. |

Example:

```json
{
  "id": "kas",
  "destinationArea": "domestic",
  "tripCost": { "currency": "TRY", "travelPerPerson": 4500, "dailyPerPerson": 4000 }
}
```

## 2. Request: `POST /recommendations`

A new optional `filters` field is added. Unlike `preferences`, it does not affect scoring; it is a **limit** that is let go of only when nothing meets it (rule 8).

```json
{
  "selectedVibes": ["sea", "food"],
  "preferences": { "durationDays": 4 },
  "filters": { "budgetAmount": 20000, "areas": ["domestic", "balkans"] }
}
```

| Field | Type | Description |
|---|---|---|
| `filters.budgetAmount` | integer, 1–10,000,000 | Whole trip budget per person (TRY). Missing = no limit. |
| `filters.areas` | array of `destinationArea` values, no repeats | Missing or empty = all regions. |

## 3. Rules the backend should apply

1. **Region:** if `areas` is non-empty, return only cities whose `destinationArea` is in the list.
2. **Number of days:** `preferences.durationDays` → otherwise `city.recommendedDays.min` → otherwise **3**.
3. **Cost:** `travelPerPerson + days × dailyPerPerson`.
4. **Budget:** if `budgetAmount` is set, return only cities whose cost ≤ `budgetAmount`. **Cities without a price are excluded.**
5. Rank the remaining cities as before, using vibes and preferences.
6. For each city that passes the budget, add this line to `reasons`:

```json
{ "key": "recommendations.why.withinBudget", "params": { "estimate": 16500, "days": 3 } }
```

`estimate` is a raw number (TRY). The app formats it in the user's language, e.g. "₺16.500".

7. Add an `estimate` field to every result (whether or not a budget was given). The app shows it on the result card as "≈ ₺16.500 per person · 3 days":

```json
{ "estimate": { "amount": 16500, "days": 3 } }
```

If the city has no `tripCost`, send `"estimate": null`.

8. **A search never comes back empty.** If no city meets every limit, let go of them in this order and stop at the first step that finds a city: `budget` → vibe threshold (`vibes`) → `budget` + `vibes` → `areas` → `areas` + `budget` → `areas` + `vibes` → all three. Every result carries what was let go in `relaxed` (`[]` for a full match), and the app tells the user. When the budget was let go, sort by `estimate.amount`, cheapest first. Such results also need these lines:

| When | List | Line |
|---|---|---|
| over budget (instead of `withinBudget`) | `caveats` | `{ "key": "recommendations.caveat.overBudget", "params": { "estimate": 23500, "days": 3 } }` |
| outside the chosen areas | `caveats` | `{ "key": "recommendations.caveat.outsideAreas", "params": {} }` |
| below the vibe threshold, with no strong or good vibe | `reasons` | `{ "key": "recommendations.why.closestMatch", "params": {} }` |

In the frontend, "Domestic / Abroad" are not separate fields: "Domestic" sends `areas: ["domestic"]`; "Abroad" sends every other area or a subset of them. The regions on the home screen are whole continents: "Europe" sends `["europe", "balkans"]`, "Asia" sends `["asia", "middle-east"]`, and their subregions send only their own area.

## 4. Removed fields

The budget level is no longer used; the typed amount replaces it:

- `City.budgetLevel` (`"low" | "medium" | "high"`) has been removed.
- `preferences.budget` has been removed from the request. If the backend sends these fields anyway, the frontend ignores them.

On the city page, the "Estimated cost" line is calculated with the same formula from `tripCost` (with no trip length given, using `recommendedDays.min`).

## 5. City guide fields (`City`)

The city page has "Where to stay" and "What to eat" sections. Both fields are optional; if one is missing or empty, its section is not shown.

| Field | Type | Required | Description |
|---|---|---|---|
| `stays` | array (at most 3) | no | Best areas to stay in, best first. Ids must not repeat. |
| `stays[].id` | kebab-case id | yes | Unique within the city. |
| `stays[].nameKey` | content key | yes | The area's name (e.g. `cities.kapadokya.stays.goreme.name`). |
| `stays[].conceptKey` | content key | yes | One sentence on what staying there is like. |
| `stays[].nightlyPrice` | `{ currency: "TRY", amount: integer > 0 }` | yes | Average price of one night in a double room. |
| `dishes` | array (at most 4) | no | Local dishes worth trying. Ids must not repeat. |
| `dishes[].id` | kebab-case id | yes | Unique within the city. |
| `dishes[].nameKey` | content key | yes | The dish's name. |
| `dishes[].descriptionKey` | content key | yes | One sentence about the dish. |

"Must see & do" uses the city's existing experiences: description, `durationMinutes` and `priceLevel`. It needs no new field.

Example:

```json
{
  "id": "kapadokya",
  "stays": [
    {
      "id": "goreme",
      "nameKey": "cities.kapadokya.stays.goreme.name",
      "conceptKey": "cities.kapadokya.stays.goreme.concept",
      "nightlyPrice": { "currency": "TRY", "amount": 4500 }
    }
  ],
  "dishes": [
    {
      "id": "testi-kebabi",
      "nameKey": "cities.kapadokya.dishes.testi-kebabi.name",
      "descriptionKey": "cities.kapadokya.dishes.testi-kebabi.description"
    }
  ]
}
```

## 6. Note on the frontend mock data

The `tripCost` values in `src/data/mock/cities.ts` and the nightly prices in `src/data/mock/cityGuides.ts` are **illustrative placeholders, not researched prices**. They are there only so the feature can be tried before the backend exists. Once the API is ready, only `recommendationService` and the repository change.

The reference implementation of these rules, with tests, is in `src/features/recommendations/engine/` (`tripFilters.ts` and `rankCities.ts`).

## 7. Experiences on the home screen

The home screen offers eight experiences, in this order: `sea`, `nightlife`, `culture`, `nature`, `food`, `adventure`, `romantic`, `city-discovery` (`HOME_VIBE_IDS` in `src/shared/constants/config.ts`). `adventure` and `city-discovery` are new:

- `GET /vibes` should return both, with the same fields as the others.
- Every city needs a score (0-100) for both in `vibeScores`. A missing score counts as 0.

`wellness`, `shopping`, `local-life` and `photography` stay in the catalogue. They still describe cities, but users can no longer pick them, so requests never contain them.
