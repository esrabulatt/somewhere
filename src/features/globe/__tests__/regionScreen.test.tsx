import { fireEvent, screen } from '@testing-library/react-native';

import { repository } from '@/data';
import { cities } from '@/data/mock/cities';
import { useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import { citiesForRegion } from '../engine';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
});

describe('region screen', () => {
  it("lists the region's cities within the budget, cheapest first", async () => {
    await renderApp('/region/domestic?budget=15000');
    expect(await screen.findByRole('header', { name: 'Türkiye' })).toBeOnTheScreen();
    const fitting = citiesForRegion(cities, 'domestic', 15000);
    expect(fitting.length).toBeGreaterThan(0);
    expect(fitting.map((city) => city.id)).not.toContain('bodrum');
    expect(screen.getByText(`${fitting.length} şehir`)).toBeOnTheScreen();
    const cheapest = fitting[0]?.id ?? '';
    const cards = screen.getAllByTestId(/^region-city-/);
    expect(cards[0]).toHaveProp('testID', `region-city-${cheapest}`);

    await fireEvent.press(screen.getByTestId(`region-city-${cheapest}`));
    expect(screen).toHavePathname(`/city/${cheapest}`);
  });

  it("shows the region's cities when none fits the budget", async () => {
    await renderApp('/region/europe?budget=5000');
    expect(await screen.findByText(/^Bu bütçeye sığan şehir yok/)).toBeOnTheScreen();
    expect(screen.getAllByTestId(/^region-city-/).length).toBeGreaterThan(0);
    await fireEvent.press(screen.getByTestId('region-budget'));
    expect(screen.queryByTestId('region-budget')).toBeNull();
  });

  it('drops the budget from its chip', async () => {
    await renderApp('/region/balkans?budget=30000');
    await fireEvent.press(await screen.findByTestId('region-budget'));
    expect(screen).toHaveSearchParams({ area: 'balkans' });
  });

  it('offers cities elsewhere for a region that has none yet', async () => {
    const all = await repository.getCities();
    const getCities = jest
      .spyOn(repository, 'getCities')
      .mockResolvedValue(all.filter((city) => city.destinationArea !== 'middle-east'));
    await renderApp('/region/middle-east');
    expect(
      await screen.findByText(/^Orta Doğu için rotalar üzerinde çalışıyoruz/),
    ).toBeOnTheScreen();
    expect(screen.getAllByTestId(/^region-city-/).length).toBeGreaterThan(0);
    getCities.mockRestore();
  });

  it('does not know an unknown region', async () => {
    await renderApp('/region/atlantis');
    expect(screen.getByText('Bu bölgeyi bulamadık')).toBeOnTheScreen();
  });
});
