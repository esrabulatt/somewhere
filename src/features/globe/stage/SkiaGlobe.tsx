import {
  Canvas,
  Circle,
  FilterMode,
  Fill,
  ImageShader,
  MipmapMode,
  Shader,
  Skia,
  useImage,
} from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';

import { globeColors } from '@/theme';
import earthDay from '@assets/images/globe/earth-day.jpg';
import earthNight from '@assets/images/globe/earth-night.jpg';

import { lightVector } from '../engine';
import { EARTH_SHADER } from './earthShader';

import { makeSphereCanvas } from './GlobeStage.styles';

import type { GlobeSphereProps } from './GlobeSphere.types';
import type { SkRuntimeEffect } from '@shopify/react-native-skia';

function makeEarth(): SkRuntimeEffect {
  const effect = Skia.RuntimeEffect.Make(EARTH_SHADER);
  if (!effect) {
    throw new Error('The globe shader did not compile');
  }
  return effect;
}

const EARTH = makeEarth();
const RADIANS = Math.PI / 180;
const SMOOTH = { filter: FilterMode.Linear, mipmap: MipmapMode.None };

/**
 * The night side of the Earth, drawn on the GPU by `EARTH_SHADER` from two photographs: the
 * Earth at Night, with a sliver of the Blue Marble where the light catches the edge. Turning
 * the globe only changes the shader's view, so it stays smooth on the UI thread. Until the
 * photographs have loaded, a plain dark disc stands in.
 */
export default function SkiaGlobe({ size, glow, latitude, longitude }: GlobeSphereProps) {
  const radius = size / 2;
  const centre = radius + glow;
  const box = size + glow * 2;
  const styles = makeSphereCanvas(box);
  const day = useImage(earthDay);
  const night = useImage(earthNight);

  const width = day?.width() ?? 1;
  const height = day?.height() ?? 1;
  const uniforms = useDerivedValue(() => {
    const view = { latitude: latitude.get(), longitude: longitude.get() };
    const [x, y, z] = lightVector(view);
    return {
      size: [width, height],
      centre: [centre, centre],
      radius,
      halo: glow,
      view: [view.latitude * RADIANS, view.longitude * RADIANS],
      light: [x, y, z],
    };
  });

  if (!day || !night) {
    return (
      <Canvas style={styles.canvas}>
        <Circle cx={centre} cy={centre} r={radius} color={globeColors.ocean} />
      </Canvas>
    );
  }
  const rect = { x: 0, y: 0, width, height };
  return (
    <Canvas style={styles.canvas}>
      <Fill>
        <Shader source={EARTH} uniforms={uniforms}>
          <ImageShader
            image={day}
            tx="repeat"
            ty="clamp"
            fit="fill"
            rect={rect}
            sampling={SMOOTH}
          />
          <ImageShader
            image={night}
            tx="repeat"
            ty="clamp"
            fit="fill"
            rect={{ x: 0, y: 0, width: night.width(), height: night.height() }}
            sampling={SMOOTH}
          />
        </Shader>
      </Fill>
    </Canvas>
  );
}
