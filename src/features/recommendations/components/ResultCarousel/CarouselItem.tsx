import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
} from 'react-native-reanimated';

import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

/** How much the cards beside the active one shrink and fade. */
const SIDE_SCALE = 0.92;
const SIDE_OPACITY = 0.6;

export type CarouselItemProps = {
  index: number;
  interval: number;
  scrollX: SharedValue<number>;
  style: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** One card slot: full size when centred, a little smaller and dimmer as it moves aside. */
export function CarouselItem({ index, interval, scrollX, style, children }: CarouselItemProps) {
  const isReducedMotion = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => {
    if (isReducedMotion) {
      return {};
    }
    const range = [(index - 1) * interval, index * interval, (index + 1) * interval];
    const x = scrollX.get();
    return {
      opacity: interpolate(x, range, [SIDE_OPACITY, 1, SIDE_OPACITY], Extrapolation.CLAMP),
      transform: [
        { scale: interpolate(x, range, [SIDE_SCALE, 1, SIDE_SCALE], Extrapolation.CLAMP) },
      ],
    };
  });
  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
