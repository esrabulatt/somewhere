type Reading = { x: number; y: number; z: number };

/** In g; the phone at rest reads 1, walking stays below 1.6. */
const SHAKE_FORCE = 1.9;
const SWINGS = 3;
const WINDOW_MS = 900;
const PAUSE_MS = 1_500;

/** Calls back after a few strong swings close together, then rests so one shake counts once. */
export function createShakeDetector(onShake: () => void): (reading: Reading, now: number) => void {
  let swings: number[] = [];
  let restUntil = 0;
  return ({ x, y, z }, now) => {
    if (now < restUntil || Math.hypot(x, y, z) < SHAKE_FORCE) {
      return;
    }
    swings = [...swings.filter((time) => now - time < WINDOW_MS), now];
    if (swings.length >= SWINGS) {
      swings = [];
      restUntil = now + PAUSE_MS;
      onShake();
    }
  };
}
