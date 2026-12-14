# API contract: budget and region search

This document describes what the frontend expects from the backend for budget and region search. The zod schemas in the frontend are the binding definition:

- `src/data/schemas/city.schema.ts`
- `src/data/schemas/preferences.schema.ts`
- `src/data/schemas/common.schema.ts`

## 1. New city fields (`City`)

| Field | Type | Required | Description |
|---|---|---|---|
| `destinationArea` | `"domestic" \| "balkans" \| "europe" \| "asia"` | yes | The group the city belongs to for the region filter. `domestic` = Türkiye. |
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

A new optional `filters` field is added. Unlike `preferences`, it does not affect scoring; it is a **hard limit**.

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

## 4. Note on the frontend mock data

The `tripCost` values in `src/data/mock/cities.ts` are **illustrative placeholders, not researched prices**. They are there only so the feature can be tried before the backend exists. Once the API is ready, only `recommendationService` and the repository change.

The reference implementation of these rules, with tests, is in `src/features/recommendations/engine/tripFilters.ts`.
