import { useEffect, useMemo } from 'react';

import { PanResponder, View } from 'react-native';

import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { clamp } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { BUDGET_SLIDER } from '../tripOptions';

import { makeStyles } from './BudgetSlider.styles';

import type {
  AccessibilityActionEvent,
  GestureResponderEvent,
  LayoutChangeEvent,
} from 'react-native';

export type BudgetSliderProps = {
  /** `undefined` (no limit) sits at the far right. */
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  accessibilityLabel: string;
  /** Spoken value, e.g. "₺20.000" or "No limit". */
  accessibilityValueText: string;
  testID?: string;
};

const { min, max, step } = BUDGET_SLIDER;
const ACCESSIBILITY_ACTIONS = [{ name: 'increment' }, { name: 'decrement' }] as const;

function fractionOf(value: number | undefined): number {
  return value === undefined ? 1 : clamp(0, 1, (value - min) / (max - min));
}

/** A position along the track, snapped to `step`; the very end means no limit. */
function valueAt(fraction: number): number | undefined {
  const snapped = Math.round((min + clamp(0, 1, fraction) * (max - min)) / step) * step;
  return snapped >= max ? undefined : snapped;
}

function stepFrom(value: number | undefined, direction: 1 | -1): number | undefined {
  const current = value === undefined ? max : clamp(min, max, value);
  return valueAt((current + direction * step - min) / (max - min));
}

/** Drag or tap along the track to set a budget; screen readers step it up and down. */
export function BudgetSlider({
  value,
  onChange,
  accessibilityLabel,
  accessibilityValueText,
  testID,
}: BudgetSliderProps) {
  const styles = useThemedStyles(makeStyles);
  const fraction = useSharedValue(fractionOf(value));
  // Shared values rather than refs: they are only read inside gesture callbacks.
  const width = useSharedValue(0);
  const startX = useSharedValue(0);

  useEffect(() => {
    fraction.set(fractionOf(value));
  }, [value, fraction]);

  const responder = useMemo(() => {
    const moveTo = (x: number) => {
      const trackWidth = width.get();
      if (trackWidth > 0) {
        fraction.set(clamp(0, 1, x / trackWidth));
        onChange(valueAt(x / trackWidth));
      }
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (event: GestureResponderEvent) => {
        startX.set(event.nativeEvent.locationX);
        moveTo(event.nativeEvent.locationX);
      },
      onPanResponderMove: (_event, gesture) => moveTo(startX.get() + gesture.dx),
    });
  }, [fraction, onChange, startX, width]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${fraction.value * 100}%` }));
  const thumbStyle = useAnimatedStyle(() => ({ left: `${fraction.value * 100}%` }));

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;
    onChange(stepFrom(value, direction));
  };

  return (
    <View
      style={styles.root}
      onLayout={(event: LayoutChangeEvent) => width.set(event.nativeEvent.layout.width)}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: accessibilityValueText }}
      accessibilityActions={ACCESSIBILITY_ACTIONS}
      onAccessibilityAction={handleAccessibilityAction}
      testID={testID}
      {...responder.panHandlers}
    >
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
      <Animated.View style={[styles.thumb, thumbStyle]} />
    </View>
  );
}
