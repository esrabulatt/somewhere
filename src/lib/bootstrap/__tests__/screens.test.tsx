import { act, fireEvent, screen } from '@testing-library/react-native';

import { MAX_SELECTED_VIBES } from '@/shared/constants';
import { useFavoritesStore, useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
  useJourneyStore.setState({ routeId: null });
  useFavoritesStore.getState().clearFavorites();
});

describe('onboarding', () => {
  it('pages forward and finishes on the last page', async () => {
    useSettingsStore.setState({ hasSeenOnboarding: false });
    await renderApp();
    expect(screen.getByLabelText('Sayfa 1 / 3')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'İleri' }));
    await fireEvent.press(screen.getByRole('button', { name: 'İleri' }));
    expect(screen.getByLabelText('Sayfa 3 / 3')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Atla' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Başlayalım' }));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
  });
});

describe('vibe selection', () => {
  it('stops at the limit, explains why, and clears', async () => {
    await renderApp();
    for (const id of ['sea', 'food', 'nature', 'culture']) {
      await fireEvent.press(await screen.findByTestId(`vibe-${id}`));
    }
    expect(useSelectionStore.getState().selectedVibes).toEqual(['sea', 'food', 'nature']);
    expect(screen.getByText(`Seçilen: 3/${MAX_SELECTED_VIBES}`)).toBeOnTheScreen();
    expect(screen.getByText(/En fazla 3 deneyim seçebilirsin/)).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Temizle' }));
    expect(useSelectionStore.getState().selectedVibes).toEqual([]);
    expect(screen.queryByText(/En fazla 3 deneyim seçebilirsin/)).toBeNull();
  });
});

describe('preferences modal', () => {
  beforeEach(() => useSelectionStore.setState({ selectedVibes: ['sea'] }));

  it('skips by dropping any saved preferences', async () => {
    useSelectionStore.setState({ preferences: { budget: 'high' } });
    await renderApp('/preferences');
    await fireEvent.press(screen.getByRole('button', { name: 'Atla' }));
    expect(useSelectionStore.getState().preferences).toEqual({});
    expect(screen).toHavePathname('/explore');
  });

  it('toggles an option off, clears the draft and closes without saving', async () => {
    useSelectionStore.setState({ preferences: { travelers: 'solo' } });
    await renderApp('/');
    await fireEvent.press(screen.getByTestId('vibes-continue'));
    await fireEvent.press(screen.getByRole('button', { name: 'Hafta sonu' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Hafta sonu' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Temizle' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Kapat' }));
    expect(screen).toHavePathname('/');
    expect(useSelectionStore.getState().preferences).toEqual({ travelers: 'solo' });
  });
});

describe('detail screens', () => {
  it('shows an experience with its duration, price and tips', async () => {
    await renderApp('/experience/kas-kekova-kayak');
    expect(await screen.findByText('Süre')).toBeOnTheScreen();
    expect(screen.getByText('Fiyat')).toBeOnTheScreen();
    expect(screen.getByText('İpuçları')).toBeOnTheScreen();
  });

  it('lists a city routes and opens one', async () => {
    await renderApp('/city/kas');
    await fireEvent.press(await screen.findByTestId('city-route-kas-slow-coast'));
    expect(screen).toHavePathname('/route/kas-slow-coast');
    expect(await screen.findByText('1. gün')).toBeOnTheScreen();
  });
});

describe('saved tab', () => {
  it('starts empty, then lists saved cities newest first', async () => {
    await renderApp('/saved');
    expect(await screen.findByText('Henüz bir yer kaydetmedin')).toBeOnTheScreen();

    await act(() => {
      useFavoritesStore.getState().toggleFavorite('city', 'kas');
      useFavoritesStore.getState().toggleFavorite('city', 'mardin');
    });
    const rows = await screen.findAllByRole('button', { name: /^(Kaş|Mardin),/ });
    expect(rows[0]).toHaveAccessibleName(/^Mardin,/);
    expect(rows[1]).toHaveAccessibleName(/^Kaş,/);
    await fireEvent.press(screen.getByRole('button', { name: /^Kaş,/ }));
    expect(screen).toHavePathname('/city/kas');
  });
});

describe('profile tab', () => {
  it('changes theme and language and resets the picks', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'] });
    await renderApp('/profile');
    await fireEvent.press(await screen.findByRole('button', { name: 'Koyu' }));
    expect(useSettingsStore.getState().themePreference).toBe('dark');
    await fireEvent.press(screen.getByRole('button', { name: 'Koyu' }));
    expect(useSettingsStore.getState().themePreference).toBe('dark');

    await fireEvent.press(screen.getByRole('button', { name: 'English' }));
    expect(useSettingsStore.getState().language).toBe('en');
    await fireEvent.press(screen.getByRole('button', { name: 'Cihaz dili' }));
    expect(useSettingsStore.getState().language).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Seçimlerimi sıfırla' }));
    expect(useSelectionStore.getState().selectedVibes).toEqual([]);
  });
});
