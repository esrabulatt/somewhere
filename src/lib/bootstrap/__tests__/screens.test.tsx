import { act, fireEvent, screen } from '@testing-library/react-native';

import { MAX_SELECTED_VIBES } from '@/shared/constants';
import { useFavoritesStore, useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp, scrollToExperiences } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
  useFavoritesStore.getState().clearFavorites();
});

describe('onboarding', () => {
  it('starts from the end of the landing and lands on vibe selection', async () => {
    useSettingsStore.setState({ hasSeenOnboarding: false });
    await renderApp();
    expect(screen.getByRole('header', { name: 'Seyahatin ruhu' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Başlayalım' }));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
    expect(screen).toHavePathname('/');
    expect(await screen.findByText('Bu yolculukta ne arıyorsun?')).toBeOnTheScreen();
  });
});

describe('vibe selection', () => {
  it('stops at the limit, explains why, and clears', async () => {
    await renderApp();
    for (const id of ['sea', 'food', 'nature', 'culture']) {
      await fireEvent.press(await screen.findByTestId(`vibe-${id}`));
    }
    expect(useSelectionStore.getState().selectedVibes).toEqual(['sea', 'food', 'nature']);
    await scrollToExperiences();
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
    useSelectionStore.setState({ preferences: { season: 'winter' } });
    await renderApp('/preferences');
    await fireEvent.press(screen.getByRole('button', { name: 'Atla' }));
    expect(useSelectionStore.getState().preferences).toEqual({});
    expect(screen).toHavePathname('/explore');
  });

  it('toggles an option off, clears the draft and closes without saving', async () => {
    useSelectionStore.setState({ preferences: { travelers: 'solo' } });
    await renderApp('/trip');
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Daha fazla tercih (süre, kiminle, mevsim)' }),
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Hafta sonu' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Hafta sonu' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Temizle' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Kapat' }));
    expect(screen).toHavePathname('/trip');
    expect(useSelectionStore.getState().preferences).toEqual({ travelers: 'solo' });
  });
});

describe('detail screens', () => {
  it('shows an experience with its duration and tips, and no price', async () => {
    await renderApp('/experience/kas-kekova-kayak');
    expect(await screen.findByText('Süre')).toBeOnTheScreen();
    expect(screen.queryByText('Fiyat')).toBeNull();
    expect(screen.getByText('İpuçları')).toBeOnTheScreen();
  });

  it('lists a city routes and opens one', async () => {
    await renderApp('/city/kas');
    expect(await screen.findByText('3 günlük rota · Deniz ve huzur')).toBeOnTheScreen();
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
  it('changes theme and language', async () => {
    await renderApp('/profile');
    await fireEvent.press(await screen.findByRole('button', { name: 'Koyu' }));
    expect(useSettingsStore.getState().themePreference).toBe('dark');
    await fireEvent.press(screen.getByRole('button', { name: 'Koyu' }));
    expect(useSettingsStore.getState().themePreference).toBe('dark');

    await fireEvent.press(screen.getByRole('button', { name: 'English' }));
    expect(useSettingsStore.getState().language).toBe('en');
    await fireEvent.press(screen.getByRole('button', { name: 'Cihaz dili' }));
    expect(useSettingsStore.getState().language).toBeNull();
  });
});
