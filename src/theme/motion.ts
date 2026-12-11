/** Animation timings (ms) and spring presets used by Reanimated. */
export const motion = {
  durationFast: 150,
  durationBase: 250,
  durationSlow: 600,
  durationPulse: 900,
  pressedScale: 0.97,
  selectedScale: 1.03,
  pressedOpacity: 0.85,
  spring: { damping: 18, stiffness: 220, mass: 1 },
} as const;
