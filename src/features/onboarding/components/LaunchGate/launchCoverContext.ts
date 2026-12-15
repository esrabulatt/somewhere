import { createContext, useContext } from 'react';

/** Brings the launch cover back down; null where there is no cover (outside `LaunchGate`). */
export const LaunchCoverContext = createContext<(() => void) | null>(null);

/** The function that shows the launch cover again, or null when the app has none. */
export function useShowLaunchCover(): (() => void) | null {
  return useContext(LaunchCoverContext);
}
