import { useCallback } from 'react';

import { usePanGesture } from 'react-native-gesture-handler';
import {
  cancelAnimation,
  Easing,
  useReducedMotion,
  useSharedValue,
  withDecay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useAppTheme } from '@/theme';

import { clampViewLatitude, dragToDegrees, MAX_VIEW_LATITUDE, nearestLongitude } from '../engine';

import type { GlobeView } from '../engine';

/** Where the globe first looks: Europe on the left, Türkiye in the middle, India on the right. */
export const INITIAL_VIEW: GlobeView = { latitude: 28, longitude: 40 };
/** Sideways travel before a drag turns the globe (lets taps reach the pins). */
const ACTIVE_OFFSET = 8;
/** Travel up or down first leaves the drag to the page, which scrolls. */
const SCROLL_OFFSET = 10;
/** Slows a fling down so the globe coasts rather than spins away. */
const DECAY_RATE = 0.994;
/** How long turning to a region takes, as a multiple of the slow motion duration. */
export const TURN_DURATION_FACTOR = 1.5;

/**
 * The globe's viewpoint as shared values, a drag that turns it (and coasts after a fling),
 * and `turnTo` that brings a point to the centre the short way round. A drag has to start
 * sideways, so that swiping up or down over the globe still scrolls the page; once it has,
 * the globe follows the finger both ways.
 */
export function useGlobeView(radius: number, onDragStart: () => void) {
  const { motion } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const latitude = useSharedValue(INITIAL_VIEW.latitude);
  const longitude = useSharedValue(INITIAL_VIEW.longitude);
  const dragStart = useSharedValue(INITIAL_VIEW);

  const gesture = usePanGesture({
    activeOffsetX: [-ACTIVE_OFFSET, ACTIVE_OFFSET],
    failOffsetY: [-SCROLL_OFFSET, SCROLL_OFFSET],
    // The same for browsers, where CSS decides what a touch may do. The detector's own prop is
    // reset when the gesture is configured, so it has to be set here.
    // @ts-expect-error -- the web handler reads `touchAction`, but its public type leaves it out
    touchAction: 'pan-y',
    onActivate: () => {
      'worklet';
      cancelAnimation(longitude);
      cancelAnimation(latitude);
      dragStart.set({ latitude: latitude.get(), longitude: longitude.get() });
      scheduleOnRN(onDragStart);
    },
    onUpdate: (event) => {
      'worklet';
      const start = dragStart.get();
      longitude.set(start.longitude - dragToDegrees(event.translationX, radius));
      // Dragging down brings the north into view, like pulling the globe round.
      latitude.set(clampViewLatitude(start.latitude + dragToDegrees(event.translationY, radius)));
    },
    onDeactivate: (event) => {
      'worklet';
      if (!isReducedMotion) {
        longitude.set(
          withDecay({
            velocity: -dragToDegrees(event.velocityX, radius),
            deceleration: DECAY_RATE,
          }),
        );
        latitude.set(
          withDecay({
            velocity: dragToDegrees(event.velocityY, radius),
            deceleration: DECAY_RATE,
            clamp: [-MAX_VIEW_LATITUDE, MAX_VIEW_LATITUDE],
          }),
        );
      }
    },
  });

  const turnTo = useCallback(
    (target: GlobeView) => {
      const toLongitude = nearestLongitude(longitude.get(), target.longitude);
      const toLatitude = clampViewLatitude(target.latitude);
      if (isReducedMotion) {
        longitude.set(toLongitude);
        latitude.set(toLatitude);
        return;
      }
      const config = {
        duration: motion.durationSlow * TURN_DURATION_FACTOR,
        easing: Easing.inOut(Easing.cubic),
      };
      longitude.set(withTiming(toLongitude, config));
      latitude.set(withTiming(toLatitude, config));
    },
    [isReducedMotion, latitude, longitude, motion.durationSlow],
  );

  return { latitude, longitude, gesture, turnTo };
}
