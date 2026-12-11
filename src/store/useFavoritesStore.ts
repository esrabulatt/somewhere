import { useCallback } from 'react';

import { z } from 'zod';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { idSchema } from '@/data/schemas';
import { STORAGE_KEYS } from '@/shared/constants';

import { zustandStorage } from './storage';

export const FAVORITE_KINDS = ['city', 'route', 'experience'] as const;
export type FavoriteKind = (typeof FAVORITE_KINDS)[number];

const favoritesSchema = z.object({
  city: z.array(idSchema),
  route: z.array(idSchema),
  experience: z.array(idSchema),
});

type FavoriteIds = z.infer<typeof favoritesSchema>;

type FavoritesState = {
  /** Newest first, per kind. */
  ids: FavoriteIds;
  toggleFavorite: (kind: FavoriteKind, id: string) => boolean;
  clearFavorites: () => void;
};

const EMPTY: FavoriteIds = { city: [], route: [], experience: [] };

/** Saved cities, routes and experiences, kept on the device (no account in the MVP). */
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: EMPTY,
      /** Returns true when the item is saved after the call. */
      toggleFavorite: (kind, id) => {
        const current = get().ids[kind];
        const isSaved = current.includes(id);
        const next = isSaved ? current.filter((saved) => saved !== id) : [id, ...current];
        set({ ids: { ...get().ids, [kind]: next } });
        return !isSaved;
      },
      clearFavorites: () => set({ ids: EMPTY }),
    }),
    {
      name: STORAGE_KEYS.favorites,
      storage: zustandStorage,
      partialize: ({ ids }) => ({ ids }),
      merge: (persisted, current) => {
        const parsed = z.object({ ids: favoritesSchema }).safeParse(persisted);
        return parsed.success ? { ...current, ids: parsed.data.ids } : current;
      },
    },
  ),
);

/** Re-renders only when this one item's saved state changes. */
export function useIsFavorite(kind: FavoriteKind, id: string): boolean {
  return useFavoritesStore((state) => state.ids[kind].includes(id));
}

/** Saved state of one item plus a toggle bound to it, for save buttons on detail screens. */
export function useFavoriteToggle(kind: FavoriteKind, id: string): [boolean, () => void] {
  const isFavorite = useIsFavorite(kind, id);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const toggle = useCallback(() => {
    toggleFavorite(kind, id);
  }, [toggleFavorite, kind, id]);
  return [isFavorite, toggle];
}
