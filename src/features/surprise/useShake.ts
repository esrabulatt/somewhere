import { useEffect, useEffectEvent } from 'react';

import { Platform } from 'react-native';

import { Accelerometer } from 'expo-sensors';

import { createShakeDetector } from './shakeDetector';

const INTERVAL_MS = 100;

/** Listens for a shake of the phone while `isActive`. */
export function useShake(onShake: () => void, isActive: boolean): void {
  const handleShake = useEffectEvent(onShake);
  useEffect(() => {
    if (!isActive || Platform.OS === 'web') {
      return undefined;
    }
    const detect = createShakeDetector(() => handleShake());
    Accelerometer.setUpdateInterval(INTERVAL_MS);
    const subscription = Accelerometer.addListener((reading) => detect(reading, Date.now()));
    return () => subscription.remove();
  }, [isActive]);
}
