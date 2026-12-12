import * as Haptics from 'expo-haptics';

import { haptics, logger } from '@/shared/utils';

jest.mock('expo-haptics', () => ({
  ImpactFeedbackStyle: { Light: 'light' },
  NotificationFeedbackType: { Warning: 'warning' },
  impactAsync: jest.fn(() => Promise.resolve()),
  notificationAsync: jest.fn(() => Promise.reject(new Error('no taptic engine'))),
}));

describe('haptics', () => {
  it('plays a light impact', () => {
    haptics.light();
    expect(Haptics.impactAsync).toHaveBeenCalledWith('light');
  });

  it('logs instead of throwing when feedback is unavailable', async () => {
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    haptics.warning();
    expect(Haptics.notificationAsync).toHaveBeenCalledWith('warning');
    await Promise.resolve();
    await Promise.resolve();
    expect(warn).toHaveBeenCalledWith('Haptic feedback failed', expect.any(Error));
    warn.mockRestore();
  });
});
