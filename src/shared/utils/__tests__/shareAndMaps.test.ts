import { Linking, Platform, Share } from 'react-native';

import { mapSearchUrl, mapUrl, openInMaps, searchInMaps, shareText } from '@/shared/utils';

const place = { latitude: 38.6431, longitude: 34.8289 };

afterEach(() => jest.restoreAllMocks());

describe('openInMaps', () => {
  it('builds a link for the maps app of the platform', () => {
    expect(mapUrl(place, 'Göreme')).toBe(
      'https://maps.apple.com/?ll=38.6431,34.8289&q=G%C3%B6reme',
    );
  });

  it('falls back to the web map when the app cannot open', async () => {
    const openURL = jest
      .spyOn(Linking, 'openURL')
      .mockRejectedValueOnce(new Error('no app'))
      .mockResolvedValueOnce(undefined);
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    await openInMaps(place, 'Göreme');
    expect(openURL).toHaveBeenLastCalledWith(
      'https://www.google.com/maps/search/?api=1&query=38.6431,34.8289',
    );
  });
});

describe('searchInMaps', () => {
  it('looks a place up by its name', () => {
    expect(mapSearchUrl('Pandeli, İstanbul')).toBe(
      'https://maps.apple.com/?q=Pandeli%2C%20%C4%B0stanbul',
    );
  });

  it('falls back to the web map when the app cannot open', async () => {
    const openURL = jest
      .spyOn(Linking, 'openURL')
      .mockRejectedValueOnce(new Error('no app'))
      .mockResolvedValueOnce(undefined);
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    await searchInMaps('Pandeli, İstanbul');
    expect(openURL).toHaveBeenLastCalledWith(
      'https://www.google.com/maps/search/?api=1&query=Pandeli%2C%20%C4%B0stanbul',
    );
  });
});

describe('shareText', () => {
  it('uses the share sheet on a phone', async () => {
    const share = jest
      .spyOn(Share, 'share')
      .mockResolvedValueOnce({ action: Share.sharedAction, activityType: undefined })
      .mockResolvedValueOnce({ action: Share.dismissedAction, activityType: undefined });
    expect(await shareText('Plan', 'text')).toBe('shared');
    expect(await shareText('Plan', 'text')).toBe('dismissed');
    expect(share).toHaveBeenCalledWith({ title: 'Plan', message: 'text' }, { subject: 'Plan' });
  });

  it('reports a failure instead of throwing', async () => {
    jest.spyOn(Share, 'share').mockRejectedValueOnce(new Error('busy'));
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(await shareText('Plan', 'text')).toBe('failed');
  });

  describe('on the web', () => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
    const setNavigator = (value: object) =>
      Object.defineProperty(globalThis, 'navigator', { value, configurable: true });

    beforeEach(() => jest.replaceProperty(Platform, 'OS', 'web'));
    afterEach(() => {
      if (original !== undefined) {
        Object.defineProperty(globalThis, 'navigator', original);
      }
    });

    it('uses the browser share sheet when there is one', async () => {
      const share = jest.fn().mockResolvedValue(undefined);
      setNavigator({ share });
      expect(await shareText('Plan', 'text')).toBe('shared');
      expect(share).toHaveBeenCalledWith({ title: 'Plan', text: 'text' });
    });

    it('copies the text when the browser cannot share', async () => {
      const writeText = jest.fn().mockResolvedValue(undefined);
      setNavigator({ clipboard: { writeText } });
      expect(await shareText('Plan', 'text')).toBe('copied');
      expect(writeText).toHaveBeenCalledWith('text');
    });

    it('fails when it can neither share nor copy', async () => {
      setNavigator({});
      expect(await shareText('Plan', 'text')).toBe('failed');
    });
  });
});
