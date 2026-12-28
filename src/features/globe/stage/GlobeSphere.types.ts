import type { SharedValue } from 'react-native-reanimated';

export type GlobeSphereProps = {
  /** Diameter of the globe in points. */
  size: number;
  /** Room around the globe for its glow. */
  glow: number;
  latitude: SharedValue<number>;
  longitude: SharedValue<number>;
};
