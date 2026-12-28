/** Animation timings (ms) and spring presets used by Reanimated. */
export const motion = {
  durationFast: 150,
  durationBase: 250,
  durationSlow: 600,
  durationPulse: 900,
  /** One flight of the moon around the chosen region's planet. */
  durationOrbit: 1100,
  pressedScale: 0.97,
  pressedOpacity: 0.85,
  shakeDistance: 8,
  shakeStepDuration: 50,
  shakeRepeats: 4,
  parallaxFactor: 0.5,
  /** Landing: the hero text is gone once the page has scrolled this share of the screen. */
  heroFadeRatio: 0.6,
  /** Landing: the scroll cue is gone after this share of the screen. */
  cueFadeRatio: 0.15,
  /** Landing: a section starts to appear when its top reaches this share of the screen height… */
  revealStartRatio: 0.95,
  /** …and is fully shown when its top reaches this share. */
  revealEndRatio: 0.7,
  /** How far (pt) a section slides up while it appears. */
  revealDistance: 24,
  /** Slow "Ken Burns" drift of a cover photo: one leg of the loop (ms)… */
  kenBurnsDuration: 14000,
  /** …how far it zooms in… */
  kenBurnsScale: 1.12,
  /** …and how far (pt) it slides sideways. */
  kenBurnsDrift: -16,
  favoritePopScale: 1.25,
  spring: { damping: 18, stiffness: 220, mass: 1 },
} as const;
