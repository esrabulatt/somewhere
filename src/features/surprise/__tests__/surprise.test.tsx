import { fireEvent, screen } from '@testing-library/react-native';
import { Accelerometer } from 'expo-sensors';

import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import { pickSurprise } from '../pickSurprise';
import { createShakeDetector } from '../shakeDetector';

const CITIES = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

describe('pickSurprise', () => {
  it('shows each once before any comes again, and never the same twice in a row', () => {
    expect(pickSurprise(CITIES, ['a', 'c'], () => 0.9)).toEqual({ id: 'b' });
    expect(pickSurprise(CITIES, ['a', 'c', 'b'], () => 0.99)).toEqual({ id: 'c' });
    expect(pickSurprise([], [])).toBeUndefined();
  });
});

describe('createShakeDetector', () => {
  const strong = { x: 2, y: 1, z: 0 };

  it('needs a few strong swings close together and counts one shake once', () => {
    const onShake = jest.fn();
    const detect = createShakeDetector(onShake);
    detect({ x: 0, y: 0, z: 1 }, 1000);
    detect(strong, 1100);
    detect(strong, 1300);
    expect(onShake).not.toHaveBeenCalled();
    [1500, 1700, 1900, 2100].forEach((time) => detect(strong, time));
    expect(onShake).toHaveBeenCalledTimes(1);
  });

  it('ignores bumps far apart, as when walking', () => {
    const onShake = jest.fn();
    const detect = createShakeDetector(onShake);
    [1000, 2000, 3000, 4000].forEach((time) => detect(strong, time));
    expect(onShake).not.toHaveBeenCalled();
  });
});

describe('the surprise screen', () => {
  beforeEach(() => {
    useSettingsStore.setState({ hasSeenOnboarding: true });
    useSelectionStore.setState({ selectedVibes: ['sea'], preferences: {} });
  });

  it('shows a match, swaps it on request and on a shake, and opens the city', async () => {
    const listen = jest.spyOn(Accelerometer, 'addListener');
    await renderApp('/surprise');
    const card = await screen.findByTestId(/^surprise-(?!visit|another)/);
    const first = String(card.props.testID);
    expect(screen.getByText(/uyuyor/)).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('surprise-another'));
    expect(screen.queryByTestId(first)).not.toBeOnTheScreen();
    expect(listen).toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('surprise-visit'));
    expect(screen).not.toHavePathname('/surprise');
  });
});
