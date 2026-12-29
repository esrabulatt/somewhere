# API contract: membership

This document describes what the frontend expects from the backend for membership. The app side is written and calls these endpoints: `src/features/account/services/HttpAuthClient.ts`, with the shapes of the answers in `session.ts` next to it. Nothing imitates the server, so membership works as soon as the endpoints do.

Membership is **optional**: every screen works without an account, and no existing endpoint may start to require one.

## 1. Endpoints

All requests and responses are JSON over HTTPS. Endpoints marked 🔒 need `Authorization: Bearer <accessToken>`. Every request carries `X-Client: app` (phone) or `X-Client: web` (browser); section 5 says what that changes.

| Request | Body | Success |
|---|---|---|
| `POST /auth/sign-up` | `{ "name", "email", "password", "language" }` | `201` session |
| `POST /auth/sign-in` | `{ "email", "password" }` | `200` session |
| `POST /auth/refresh` | `{ "refreshToken" }` | `200` session, with a new refresh token and the current account |
| `POST /auth/sign-out` | `{ "refreshToken" }` | `204` |
| `POST /auth/password-reset` | `{ "email", "language" }` | `202`, always |
| `DELETE /me` 🔒 | none | `204` |

`language` is `"tr"` or `"en"` and decides the language of the emails.

**Account**

```json
{ "id": "usr_1", "name": "Deniz Gezgin", "email": "gezgin@example.com" }
```

**Session**

```json
{
  "account": { "id": "usr_1", "name": "Deniz Gezgin", "email": "gezgin@example.com" },
  "accessToken": "…",
  "refreshToken": "…",
  "expiresInSeconds": 900
}
```

## 2. Errors

An error body is `{ "code": "…" }`. The app writes the message itself, in the user's language.

| Status | `code` | When |
|---|---|---|
| `409` | `email-taken` | Signing up with an address that has an account |
| `401` | `invalid-credentials` | Wrong email **or** wrong password; never say which |
| `401` | `session-expired` | The access or refresh token is no longer valid |
| `422` | `invalid-input` | A field breaks the rules in section 3 |
| `429` | `too-many-requests` | Too many tries |

The app has its own message for each of these. The `code` is required: anything else, including no answer within 15 seconds, shows "We could not connect. Please try again shortly."

On `session-expired` from `/me` the app refreshes once and tries again. On `session-expired` from `/auth/refresh` while opening, it signs the member out.

## 3. Field rules

| Field | Rule |
|---|---|
| `name` | 1–60 characters after trimming |
| `email` | A valid address; trim it, and compare without regard to case |
| `password` | At least 8 characters; accept long ones and any character, and never trim it |

The app checks these too, but the server must not rely on that.

## 4. What the server must take care of

1. Store passwords only as a salted hash made for passwords (Argon2id or bcrypt). Never log or return them.
2. Limit the number of sign-in, sign-up and password reset tries per address and per IP.
3. `POST /auth/password-reset` answers `202` whether or not the address has an account.
4. The link in the reset email works once and for a short time (30 minutes or less). It opens a page on the server where the new password is set; the app has no screen for that.
5. After a password change, end all other sessions.
6. Refresh tokens work once: each refresh returns a new one and cancels the old one. Let the old one work for another 60 seconds: two browser tabs may refresh together, or an answer may get lost. Keep a refresh token valid for weeks (for example 60 days) and shorter than 1 KB, because the app signs members back in with it.
7. `DELETE /me` deletes the account and its data. Apple requires apps with sign-up to offer this inside the app.

## 5. Phone and browser

| | `X-Client: app` | `X-Client: web` |
|---|---|---|
| Refresh token in answers | In the body, as `refreshToken` | In a cookie; leave `refreshToken` out of the body |
| Refresh token in `/auth/refresh` and `/auth/sign-out` | In the body | In the cookie; the body is `{}` |
| Where the app keeps it | The phone's encrypted storage | Nowhere; scripts cannot read it |

- **Cookie:** `HttpOnly; Secure; SameSite=Lax; Path=/auth` (with the prefix, if the API's address has one, such as `/v1/auth`). `/auth/sign-out` and `DELETE /me` answer with a `Set-Cookie` that expires it, using the same name and path.
- **Domain:** put the site and the API under one domain, for example `example.com` and `api.example.com`. With unrelated domains, browsers do not send the cookie.
- **CORS**, for the site's exact address (never `*`): `Access-Control-Allow-Origin: https://example.com`, `Access-Control-Allow-Credentials: true`, `Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS`, `Access-Control-Allow-Headers: Authorization, Content-Type, X-Client`.
- Refuse `/auth/*` requests without an `X-Client` header. Another site cannot add it without passing CORS, so this protects the cookie.

## 6. Connecting the app

Set `EXPO_PUBLIC_API_URL` to the API's address when building (see `.env.example`), then build again. Nothing in the code changes. Released builds accept only `https`; without an address they hide membership. In development, membership is always visible and a local `http` server also works.

## 7. Still to be decided

- **Privacy notice and consent.** Collecting names and email addresses needs a privacy notice (KVKK in Türkiye, GDPR in the EU). The sign-up screen has no such text yet; it needs one before release.
- **Email verification.** Whether a new member must confirm their address before anything else works.
- **Saved places across devices.** Favourites and the journey stay on the device for now. Syncing them needs its own endpoints and a rule for merging what was saved before signing in.
