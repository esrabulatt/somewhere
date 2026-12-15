import { useCallback } from 'react';

import { useWindowDimensions } from 'react-native';

import { usePanGesture } from 'react-native-gesture-handler';
import {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useAppTheme } from '@/theme';

/** Share of the screen height a drag must pass to open the app. */
const SWIPE_DISTANCE_RATIO = 0.22;
/** An upward flick faster than this (points/s) opens the app whatever the distance. */
const SWIPE_VELOCITY = 800;
/** Upward travel before the drag takes over (lets taps reach the button). */
const ACTIVE_OFFSET = 12;
/** Sideways travel that cancels the drag. */
const FAIL_OFFSET_X = 24;

/**
 * The cover follows the finger upwards; released far or fast enough it slides off the top
 * and `onDismiss` runs, otherwise it springs back. `slideAway` does the same for the button.
 */
export function useCoverSwipe(onDismiss: () => void) {
  const { height } = useWindowDimensions();
  const { motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const translateY = useSharedValue(0);

  const slideOff = useCallback(
    (duration: number) => {
      'worklet';
      translateY.set(
        withTiming(-height, { duration, easing: Easing.out(Easing.cubic) }, (isFinished) => {
          'worklet';
          if (isFinished === true) {
            scheduleOnRN(onDismiss);
          }
        }),
      );
    },
    [translateY, height, onDismiss],
  );

  const slideAway = useCallback(() => {
    if (isReducedMotion) {
      onDismiss();
    } else {
      slideOff(motion.durationSlow);
    }
  }, [isReducedMotion, onDismiss, slideOff, motion.durationSlow]);

  const gesture = usePanGesture({
    activeOffsetY: -ACTIVE_OFFSET,
    failOffsetX: [-FAIL_OFFSET_X, FAIL_OFFSET_X],
    onUpdate: (event) => {
      'worklet';
      translateY.set(Math.min(0, event.translationY));
    },
    onDeactivate: (event) => {
      'worklet';
      const isFarEnough = event.translationY < -height * SWIPE_DISTANCE_RATIO;
      if (isFarEnough || event.velocityY < -SWIPE_VELOCITY) {
        slideOff(motion.durationBase);
      } else {
        translateY.set(withSpring(0));
      }
    },
  });

  const coverStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.get() }] }));

  return { gesture, coverStyle, slideAway };
}
