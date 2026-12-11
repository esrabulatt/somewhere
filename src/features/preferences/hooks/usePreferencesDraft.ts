import { useCallback, useState } from 'react';

import { useSelectionStore } from '@/store';

import type { TravelPreferences } from '@/data';

/**
 * Edits a copy of the saved preferences; nothing is stored until `commit`, so closing the
 * modal discards half-finished changes.
 */
export function usePreferencesDraft() {
  const saved = useSelectionStore((state) => state.preferences);
  const setPreferences = useSelectionStore((state) => state.setPreferences);
  const [draft, setDraft] = useState<TravelPreferences>(saved);

  const update = useCallback(
    <K extends keyof TravelPreferences>(key: K, value: TravelPreferences[K] | undefined) => {
      setDraft((current) => {
        const next = { ...current };
        if (value === undefined) {
          delete next[key];
        } else {
          next[key] = value;
        }
        return next;
      });
    },
    [],
  );

  const clear = useCallback(() => setDraft({}), []);
  const commit = useCallback(() => setPreferences(draft), [draft, setPreferences]);
  const discard = useCallback(() => setPreferences({}), [setPreferences]);

  return { draft, update, clear, commit, discard };
}
