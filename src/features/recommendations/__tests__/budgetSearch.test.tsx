import { screen, within } from '@testing-library/react-native';

import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
});

describe('budget and region search', () => {
  it('shows only domestic cities whose whole trip fits 20.000 ₺, and says why', async () => {
    useSelectionStore.setState({
      selectedVibes: ['sea'],
      preferences: {},
      filters: { budgetAmount: 20000, areas: ['domestic'] },
    });
    await renderApp('/explore');
    expect(await screen.findByText('Kaş')).toBeOnTheScreen();
    expect(screen.queryByText('Bodrum')).toBeNull();
    expect(screen.queryByText('Kotor')).toBeNull();
    expect(
      screen.getByText('Kişi başı tahmini ₺16.500 (3 gün), bütçene sığıyor'),
    ).toBeOnTheScreen();
    expect(
      within(screen.getByTestId('result-kas-cost')).getByText('Kişi başı ≈ ₺16.500 · 3 gün'),
    ).toBeOnTheScreen();
  });

  it('explains an empty result when nothing fits', async () => {
    useSelectionStore.setState({
      selectedVibes: ['sea'],
      preferences: {},
      filters: { budgetAmount: 1000 },
    });
    await renderApp('/explore');
    expect(await screen.findByText('Bu kriterlerle eşleşme bulamadık')).toBeOnTheScreen();
    expect(
      screen.getByText(
        'Bütçeni artırmayı, başka bir bölge seçmeyi ya da tercihlerini gevşetmeyi dene.',
      ),
    ).toBeOnTheScreen();
  });
});
