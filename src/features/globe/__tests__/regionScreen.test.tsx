import { fireEvent, screen } from '@testing-library/react-native';

import { useSettingsStore } from '@/store';
import { renderApp } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
});

describe('region screen', () => {
  it("lists the region's cities within the budget, cheapest first", async () => {
    await renderApp('/region/domestic?budget=15000');
    expect(await screen.findByRole('header', { name: 'Türkiye' })).toBeOnTheScreen();
    expect(screen.getByText('8 şehir')).toBeOnTheScreen();
    const cards = screen.getAllByTestId(/^region-city-/);
    expect(cards[0]).toHaveProp('testID', 'region-city-safranbolu');
    expect(screen.queryByTestId('region-city-bodrum')).toBeNull();

    await fireEvent.press(screen.getByTestId('region-city-safranbolu'));
    expect(screen).toHavePathname('/city/safranbolu');
  });

  it("shows the region's cities when none fits the budget", async () => {
    await renderApp('/region/europe?budget=5000');
    expect(await screen.findByText(/^Bu bütçeye sığan şehir yok/)).toBeOnTheScreen();
    expect(screen.getByTestId('region-city-lisbon')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('region-budget'));
    expect(screen.queryByTestId('region-budget')).toBeNull();
  });

  it('drops the budget from its chip', async () => {
    await renderApp('/region/balkans?budget=30000');
    await fireEvent.press(await screen.findByTestId('region-budget'));
    expect(screen).toHaveSearchParams({ area: 'balkans' });
  });

  it('offers cities elsewhere for a region that has none yet', async () => {
    await renderApp('/region/middle-east');
    expect(
      await screen.findByText(/^Orta Doğu için rotalar üzerinde çalışıyoruz/),
    ).toBeOnTheScreen();
    expect(screen.getAllByTestId(/^region-city-/).length).toBeGreaterThan(0);
  });

  it('does not know an unknown region', async () => {
    await renderApp('/region/atlantis');
    expect(screen.getByText('Bu bölgeyi bulamadık')).toBeOnTheScreen();
  });
});
