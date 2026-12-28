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

  it('shows the closest places and says why when nothing fits', async () => {
    useSelectionStore.setState({
      selectedVibes: ['sea'],
      preferences: {},
      filters: { budgetAmount: 1000 },
    });
    await renderApp('/explore');
    expect(await screen.findByRole('header', { name: 'Sana en yakın yerler' })).toBeOnTheScreen();
    expect(
      screen.getByText('Bu bütçeye sığan yer yok; en uygun fiyatlıları öne aldık.'),
    ).toBeOnTheScreen();
    expect(screen.getAllByTestId(/^result-.+-cost$/).length).toBeGreaterThan(0);
  });
});
