import { fireEvent, screen, waitFor, within } from '@testing-library/react-native';

import { repository } from '@/data';
import { cities } from '@/data/mock/cities';
import { HOME_VIBE_IDS } from '@/shared/constants';
import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp, scrollToExperiences } from '@/test';

const inEurope = cities.filter((city) => ['europe', 'balkans'].includes(city.destinationArea));

/** As if the data had no city in Africa yet. */
async function withoutAfrica() {
  const all = await repository.getCities();
  jest
    .spyOn(repository, 'getCities')
    .mockResolvedValue(all.filter((city) => city.destinationArea !== 'africa'));
}

afterEach(() => {
  jest.restoreAllMocks();
});

const filters = () => useSelectionStore.getState().filters;

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {}, filters: {} });
});

async function openHome() {
  await renderApp('/');
  await waitFor(() => expect(screen.getByTestId('vibe-sea')).toBeOnTheScreen());
}

describe('home: the globe', () => {
  it('opens on the title and the globe, without the budget or the next step', async () => {
    await openHome();
    expect(screen.getByRole('header', { name: 'Bir sonraki hikâyen nerede?' })).toBeOnTheScreen();
    expect(screen.getByTestId('globe-stage')).toBeOnTheScreen();
    expect(screen.queryByText(/bütçe/i)).toBeNull();
    expect(screen.queryByTestId('vibes-continue')).toBeNull();
  });

  it('looks anywhere by default and offers Türkiye and the continents first', async () => {
    await openHome();
    expect(screen.getByTestId('globe-region-all')).toBeSelected();
    const chips = screen.getAllByTestId(/^globe-region-/);
    const names = [
      'Her yer',
      'Türkiye',
      'Avrupa',
      'Asya',
      'Afrika',
      'Kuzey Amerika',
      'Güney Amerika',
      'Okyanusya',
    ];
    expect(chips).toHaveLength(names.length);
    names.forEach((name, index) => expect(chips[index]).toHaveTextContent(name, { exact: false }));
    expect(screen.queryByTestId('globe-subregion-balkans')).toBeNull();
  });

  it('says how many cities wait in each region', async () => {
    await withoutAfrica();
    await openHome();
    expect(
      screen.getByRole('button', { name: `Avrupa, ${inEurope.length} şehir` }),
    ).toBeOnTheScreen();
    const all = within(screen.getByTestId('globe-region-all'));
    expect(
      all.getByText(`${cities.filter((city) => city.destinationArea !== 'africa').length} şehir`),
    ).toBeOnTheScreen();
    const soon = within(screen.getByTestId('globe-region-africa'));
    expect(soon.getByText('Yakında')).toBeOnTheScreen();
  });

  it('opens the cities of a region from its planet, and keeps it for the search', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-region-domestic'));
    expect(screen).toHavePathname('/region/domestic');
    expect(await screen.findByTestId('region-city-safranbolu')).toBeOnTheScreen();
    expect(filters().areas).toEqual(['domestic']);

    await fireEvent.press(screen.getByRole('button', { name: 'Geri' }));
    expect(screen).toHavePathname('/');
    expect(screen.getByTestId('globe-region-domestic')).toBeSelected();
    expect(screen.queryByTestId('globe-callout')).toBeNull();
  });

  it('opens a subregion the same way', async () => {
    useSelectionStore.setState({ filters: { areas: ['europe', 'balkans'] } });
    await openHome();
    expect(screen.getByTestId('globe-subregion-europe')).toBeSelected();
    await fireEvent.press(screen.getByTestId('globe-subregion-balkans'));
    expect(screen).toHavePathname('/region/balkans');
    expect(filters().areas).toEqual(['balkans']);
  });

  it('opens every city from anywhere, and drops the region', async () => {
    useSelectionStore.setState({ filters: { areas: ['asia', 'middle-east'] } });
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-region-all'));
    expect(screen).toHavePathname('/region/all');
    expect(await screen.findByRole('header', { name: 'Her yer' })).toBeOnTheScreen();
    expect(await screen.findByText(`${cities.length} şehir`)).toBeOnTheScreen();
    expect(filters()).toEqual({});
  });

  it('chooses the same region from a pin, and explores it', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-pin-europe'));
    expect(screen.getByTestId('globe-region-europe')).toBeSelected();
    const callout = await screen.findByTestId('globe-callout');
    expect(within(callout).getByRole('header', { name: 'Avrupa' })).toBeOnTheScreen();
    expect(
      within(callout).getByText(new RegExp(`^\\d+ rota · ${inEurope.length} şehir$`)),
    ).toBeOnTheScreen();
    expect(within(callout).getByText(/^Kişi başı ₺[\d.]+'den başlayan$/)).toBeOnTheScreen();

    await fireEvent.press(within(callout).getByTestId('globe-explore'));
    expect(screen).toHavePathname('/region/europe');
    expect(await screen.findByText(`${inEurope.length} şehir`)).toBeOnTheScreen();
    expect(screen.getByTestId('region-city-kotor')).toBeOnTheScreen();
  });

  it('has cities in every region of the globe', async () => {
    await openHome();
    expect(screen.queryByText('Yakında')).toBeNull();
  });

  it('says a region without cities is coming soon', async () => {
    await withoutAfrica();
    await openHome();
    await fireEvent.press(screen.getByRole('button', { name: 'Afrika, yakında' }));
    expect(await screen.findByText('Henüz rota yok; yakında burada.')).toBeOnTheScreen();
    expect(screen.getByTestId('globe-explore')).toBeDisabled();
  });

  it('closes the callout on a tap away from the pins and keeps the region', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-pin-asia'));
    expect(await screen.findByTestId('globe-callout')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('globe-surface'), {
      nativeEvent: { locationX: 0, locationY: 0 },
    });
    expect(screen.queryByTestId('globe-callout')).toBeNull();
    expect(screen.getByTestId('globe-region-asia')).toBeSelected();
  });

  it('opens the profile from the menu', async () => {
    await openHome();
    await fireEvent.press(screen.getByRole('button', { name: 'Profil ve ayarlar' }));
    expect(screen).toHavePathname('/profile');
  });
});

describe('home: the experiences', () => {
  it('offers the eight experiences in order', async () => {
    await openHome();
    const cards = screen.getAllByTestId(/^vibe-/);
    expect(cards).toHaveLength(HOME_VIBE_IDS.length);
    HOME_VIBE_IDS.forEach((id, index) => expect(cards[index]).toHaveProp('testID', `vibe-${id}`));
  });

  it('needs one experience, then carries it and the region to the next step', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-region-domestic'));
    await fireEvent.press(await screen.findByRole('button', { name: 'Geri' }));
    await scrollToExperiences();
    const next = screen.getByRole('button', { name: 'Ruh halime göre keşfet' });
    expect(next).toBeDisabled();

    await fireEvent.press(screen.getByTestId('vibe-adventure'));
    expect(screen.getByTestId('vibe-adventure')).toBeSelected();
    expect(next).toBeEnabled();
    await fireEvent.press(next);
    expect(screen).toHavePathname('/trip');
    expect(await screen.findByTestId('filters-scope-domestic')).toBeSelected();
    expect(useSelectionStore.getState().selectedVibes).toEqual(['adventure']);
  });

  it('hides the next step again at the top of the page', async () => {
    await openHome();
    await scrollToExperiences();
    expect(screen.getByTestId('vibes-continue')).toBeOnTheScreen();
    await fireEvent.scroll(screen.getByTestId('home-scroll'), {
      nativeEvent: { contentOffset: { x: 0, y: 0 } },
    });
    expect(screen.queryByTestId('vibes-continue')).toBeNull();
  });
});
