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
  it("lists the region's cities by name", async () => {
    await renderApp('/region/domestic');
    expect(await screen.findByRole('header', { name: 'Türkiye' })).toBeOnTheScreen();
    const expected = citiesForRegion(cities, 'domestic');
    expect(screen.getByText(`${expected.length} şehir`)).toBeOnTheScreen();
    const first = expected[0]?.id ?? '';
    const cards = screen.getAllByTestId(/^region-city-/);
    expect(cards[0]).toHaveProp('testID', `region-city-${first}`);

    await fireEvent.press(screen.getByTestId(`region-city-${first}`));
    expect(screen).toHavePathname(`/city/${first}`);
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
