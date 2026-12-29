import { z } from 'zod';

export const accountSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  email: z.string(),
});

/** What the server answers to signing up, signing in and refreshing. */
export const sessionSchema = z.object({
  account: accountSchema,
  accessToken: z.string().min(1),
  /** Missing in browsers, where the server keeps it in an HttpOnly cookie. */
  refreshToken: z.string().min(1).optional(),
  expiresInSeconds: z.number().positive(),
});

/** What stays on the device between visits. */
export const savedSessionSchema = z.object({
  account: accountSchema,
  refreshToken: z.string().min(1).nullable(),
});
export type SavedSession = z.infer<typeof savedSessionSchema>;

export interface SessionVault {
  read(): Promise<SavedSession | null>;
  write(session: SavedSession): Promise<void>;
  clear(): Promise<void>;
}

/** Reads what a vault stored; anything unreadable counts as no session. */
export function parseSavedSession(stored: string | null): SavedSession | null {
  if (stored === null) {
    return null;
  }
  try {
    return savedSessionSchema.parse(JSON.parse(stored));
  } catch {
    return null;
  }
}
