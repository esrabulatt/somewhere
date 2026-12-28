import { useMemo } from 'react';

import { StyleSheet } from 'react-native';

import Svg, { Path } from 'react-native-svg';

import { globeColors } from '@/theme';

/** One star per this many square points, so any size of sky looks equally full. */
const AREA_PER_STAR = 900;
const SEED = 20_241_217;
/** How bright the stars are: each level is drawn as one shape, however many stars it has. */
const BRIGHTNESS = [0.2, 0.4, 0.65] as const;

/** A small seeded random generator, so the sky is the same on every launch. */
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) % 4_294_967_296;
    return state / 4_294_967_296;
  };
}

function starPath(x: number, y: number, r: number): string {
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
}

/** A quiet sky of faint stars behind the globe. */
export function StarField({ width, height }: { width: number; height: number }) {
  const levels = useMemo(() => {
    const random = seededRandom(SEED);
    const perLevel = Math.round((width * height) / AREA_PER_STAR / BRIGHTNESS.length);
    return BRIGHTNESS.map((opacity) => ({
      opacity,
      d: Array.from({ length: perLevel }, () =>
        starPath(random() * width, random() * height, 0.25 + random() ** 3 * 0.75),
      ).join(''),
    }));
  }, [height, width]);
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      {levels.map(({ opacity, d }) => (
        <Path key={opacity} d={d} fill={globeColors.star} fillOpacity={opacity} />
      ))}
    </Svg>
  );
}
