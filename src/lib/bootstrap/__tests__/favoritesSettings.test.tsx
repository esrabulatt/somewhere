import { Alert } from 'react-native';

import { act, fireEvent, screen } from '@testing-library/react-native';

import { haptics } from '@/shared/utils';
import { useFavoritesStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import type { AlertButton } from 'react-native';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
  useFavoritesStore.getState().clearFavorites();
});

afterEach(() => jest.restoreAllMocks());

/** Answers the next native dialog with its destructive button. */
function confirmNextAlert() {
  return jest.spyOn(Alert, 'alert').mockImplementation((_title, _message, buttons) => {
    const confirm = buttons?.find((button: AlertButton) => button.style === 'destructive');
    confirm?.onPress?.();
  });
}

describe('saving from detail screens', () => {
  it('saves a route with a heart and a light haptic', async () => {
    const light = jest.spyOn(haptics, 'light').mockImplementation(() => undefined);
    await renderApp('/route/kas-slow-coast');
    await fireEvent.press(await screen.findByRole('button', { name: 'Kaydet' }));
    expect(useFavoritesStore.getState().ids.route).toEqual(['kas-slow-coast']);
    expect(screen.getByTestId('route-save')).toBeSelected();
    expect(light).toHaveBeenCalledTimes(1);
  });

  it('saves and removes an experience', async () => {
    jest.spyOn(haptics, 'light').mockImplementation(() => undefined);
    await renderApp('/experience/kas-kekova-kayak');
    await fireEvent.press(await screen.findByTestId('experience-save'));
    expect(useFavoritesStore.getState().ids.experience).toEqual(['kas-kekova-kayak']);

    await fireEvent.press(screen.getByRole('button', { name: 'Kayıtlılardan çıkar' }));
    expect(useFavoritesStore.getState().ids.experience).toEqual([]);
  });
});

describe('saved tab filter', () => {
  beforeEach(() => {
    const { toggleFavorite } = useFavoritesStore.getState();
    toggleFavorite('city', 'kas');
    toggleFavorite('route', 'kas-slow-coast');
  });

  it('groups every kind and narrows the list to one type', async () => {
    await renderApp('/saved');
    expect(await screen.findByRole('button', { name: 'Tümü (2)' })).toBeSelected();
    expect(screen.getByRole('header', { name: 'Şehirler' })).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'Rotalar' })).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Rotalar (1)' }));
    expect(screen.queryByRole('button', { name: /^Kaş, Muğla/ })).toBeNull();
    expect(screen.queryByRole('header', { name: 'Rotalar' })).toBeNull();
    await fireEvent.press(
      screen.getByRole('button', { name: 'Kaş kıyısında yavaş günler, Kaş · 3 günlük rota' }),
    );
    expect(screen).toHavePathname('/route/kas-slow-coast');
  });

  it('explains an empty type without hiding the other filters', async () => {
    await renderApp('/saved');
    await fireEvent.press(await screen.findByRole('button', { name: 'Deneyimler (0)' }));
    expect(screen.getByText('Kayıtlı deneyim yok')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Tümü (2)' })).toBeOnTheScreen();
  });

  it('shows the global empty state once everything is removed', async () => {
    await renderApp('/saved');
    await screen.findByRole('button', { name: 'Tümü (2)' });
    await act(() => useFavoritesStore.getState().clearFavorites());
    expect(await screen.findByText('Henüz bir yer kaydetmedin')).toBeOnTheScreen();
  });
});

describe('profile data settings', () => {
  it('disables resets while there is nothing to reset', async () => {
    await renderApp('/profile');
    expect(await screen.findByTestId('profile-reset-selection')).toBeDisabled();
    expect(screen.getByTestId('profile-clear-favorites')).toBeDisabled();
  });

  it('asks before resetting the picks and clearing saved items', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'], preferences: { season: 'summer' } });
    useFavoritesStore.getState().toggleFavorite('experience', 'kas-kekova-kayak');
    const alert = confirmNextAlert();
    await renderApp('/profile');

    await fireEvent.press(await screen.findByRole('button', { name: 'Seçimlerimi sıfırla' }));
    expect(alert).toHaveBeenCalledWith(
      'Seçimlerin sıfırlansın mı?',
      expect.any(String),
      expect.any(Array),
    );
    expect(useSelectionStore.getState()).toMatchObject({ selectedVibes: [], preferences: {} });

    await fireEvent.press(screen.getByRole('button', { name: 'Kaydedilenleri temizle' }));
    expect(useFavoritesStore.getState().ids.experience).toEqual([]);
    expect(screen.getByTestId('profile-clear-favorites')).toBeDisabled();
  });

  it('keeps the data when the dialog is cancelled', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'] });
    jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    await renderApp('/profile');
    await fireEvent.press(await screen.findByRole('button', { name: 'Seçimlerimi sıfırla' }));
    expect(useSelectionStore.getState().selectedVibes).toEqual(['sea']);
  });

  it('shows the onboarding again', async () => {
    await renderApp('/profile');
    await fireEvent.press(await screen.findByTestId('profile-show-onboarding'));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(false);
    expect(screen).toHavePathname('/onboarding');
  });
});
