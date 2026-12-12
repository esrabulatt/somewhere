import * as Haptics from 'expo-haptics';

import { logger } from './logger';

/** Haptics are a nicety: a device without them (or in Low Power Mode) just stays silent. */
function play(feedback: () => Promise<void>): void {
  feedback().catch((error: unknown) => logger.warn('Haptic feedback failed', error));
}

export const haptics = {
  /** A light tap, for selecting or saving something. */
  light: () => play(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** A warning buzz, for an action that was refused (e.g. a selection limit). */
  warning: () => play(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};
