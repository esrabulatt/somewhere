# API contract: membership

This document describes what the frontend expects from the backend for membership. Until the backend exists, the app runs on `TrialAuthClient`, which keeps members in memory and sends nothing. The binding definition on the app side is `src/features/account/services/AuthClient.ts`.

Membership is **optional**: every screen works without an account, and no existing endpoint may start to require one.

## 1. Endpoints

All requests and responses are JSON over HTTPS. Endpoints marked 🔒 need `Authorization: Bearer <accessToken>`.

| Request | Body | Success |
|---|---|---|
| `POST /auth/sign-up` | `{ "name", "email", "password", "language" }` | `201` session |
| `POST /auth/sign-in` | `{ "email", "password" }` | `200` session |
| `POST /auth/refresh` | `{ "refreshToken" }` | `200` session, with a new refresh token |
| `POST /auth/sign-out` | `{ "refreshToken" }` | `204` |
| `POST /auth/password-reset` | `{ "email", "language" }` | `202`, always |
| `GET /me` 🔒 | none | `200` account |
| `DELETE /me` 🔒 | none | `204` |

`language` is `"tr"` or `"en"` and decides the language of the emails.

**Account**

```json
{ "id": "usr_1", "name": "Deneme Gezgin", "email": "gezgin@example.com" }
```

**Session**

```json
{
  "account": { "id": "usr_1", "name": "Deneme Gezgin", "email": "gezgin@example.com" },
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

The app shows the first two in their own words. Anything else, including no connection, currently shows "We could not connect. Please try again shortly."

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
6. Refresh tokens work once: each refresh returns a new one and cancels the old one.
7. `DELETE /me` deletes the account and its data. Apple requires apps with sign-up to offer this inside the app.

## 5. What changes in the app when the server is ready

1. Write a client for `AuthClient` that calls the endpoints above, and use it in `src/features/account/services/index.ts`.
2. Keep the tokens in `expo-secure-store` on phones, not in AsyncStorage. On the web, prefer an `HttpOnly` cookie set by the server.
3. Restore the session when the app opens, with `GET /me`. Today it lives in memory (`src/store/useAccountStore.ts`).
4. Remove `TrialNotice` and `account.trial` from the translations.
5. Set `IS_ACCOUNTS_ENABLED` in `src/shared/constants/config.ts` to `true`.

## 6. Still to be decided

- **Privacy notice and consent.** Collecting names and email addresses needs a privacy notice (KVKK in Türkiye, GDPR in the EU). The sign-up screen has no such text yet; it needs one before release.
- **Email verification.** Whether a new member must confirm their address before anything else works.
- **Saved places across devices.** Favourites and the journey stay on the device for now. Syncing them needs its own endpoints and a rule for merging what was saved before signing in.
