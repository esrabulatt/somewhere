import { useCallback, useState } from 'react';

import { useSelectionStore } from '@/store';

import type { ToggleVibeResult } from '@/store';

/** Selection state for the vibe grid, plus whether the "max 3" hint should show. */
export function useVibeSelection() {
  const selectedVibes = useSelectionStore((state) => state.selectedVibes);
  const toggleVibe = useSelectionStore((state) => state.toggleVibe);
  const clearVibes = useSelectionStore((state) => state.clearVibes);
  const [isLimitMessageVisible, setIsLimitMessageVisible] = useState(false);

  const handleToggle = useCallback(
    (vibeId: string): ToggleVibeResult => {
      const result = toggleVibe(vibeId);
      setIsLimitMessageVisible(result === 'limitReached');
      return result;
    },
    [toggleVibe],
  );

  const handleClear = useCallback(() => {
    clearVibes();
    setIsLimitMessageVisible(false);
  }, [clearVibes]);

  return { selectedVibes, isLimitMessageVisible, handleToggle, handleClear };
}
