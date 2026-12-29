import { Linking } from 'react-native';

import { fireEvent, screen, within } from '@testing-library/react-native';

import { haptics } from '@/shared/utils';
import { useSelectionStore, useSettingsStore } from '@/store';
import { firstOf, renderApp } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
});

afterEach(() => jest.restoreAllMocks());

describe('vibe cards', () => {
  it('taps lightly on a pick and warns when the limit refuses one', async () => {
    const light = jest.spyOn(haptics, 'light').mockImplementation(() => undefined);
    const warning = jest.spyOn(haptics, 'warning').mockImplementation(() => undefined);
    await renderApp();
    for (const id of ['sea', 'food', 'nature']) {
      await fireEvent.press(await screen.findByTestId(`vibe-${id}`));
    }
    expect(light).toHaveBeenCalledTimes(3);
    expect(warning).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('vibe-culture'));
    expect(warning).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Deniz ve huzur, 1. öncelik' })).toBeSelected();
  });
});

describe('results', () => {
  it('shows the match bar and why each city fits', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'] });
    await renderApp('/explore');
    const card = firstOf(await screen.findAllByTestId(/^result-/));
    expect(within(card).getByText('Neden bu şehir?')).toBeOnTheScreen();
    expect(within(card).getByRole('progressbar', { name: /^Yüzde \d+ uyum$/ })).toBeOnTheScreen();
  });

  it('stores the duration bucket as a day count', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'] });
    await renderApp('/preferences');
    await fireEvent.press(screen.getByRole('button', { name: '3–5 gün' }));
    await fireEvent.press(screen.getByTestId('preferences-show'));
    expect(useSelectionStore.getState().preferences).toEqual({ durationDays: 4 });
  });
});

describe('city detail', () => {
  it('leads the vibe fit with the best one, then the user picks, and pins experiences on the map', async () => {
    useSelectionStore.setState({ selectedVibes: ['food'] });
    await renderApp('/city/kas');
    const badges = await screen.findAllByTestId(/^city-vibe-/);
    expect(badges[0]).toHaveAccessibleName(/^Deniz ve huzur: yüzde \d+ uyum$/);
    expect(badges[1]).toHaveAccessibleName(/^Gastronomi: yüzde \d+ uyum, Seçimin$/);

    const map = await screen.findByTestId('city-map');
    expect(map).toHaveAccessibleName(/^Kaş haritası, \d+ konum işaretli$/);
    expect(await within(map).findAllByTestId('map-marker')).not.toHaveLength(0);
  });

  it('shows what to see, where to stay and what to eat', async () => {
    await renderApp('/city/kapadokya');
    expect(await screen.findByRole('header', { name: 'Mutlaka gör & yap' })).toBeOnTheScreen();
    const balloon = await screen.findByTestId('city-sight-kapadokya-balloon');
    expect(balloon).toHaveAccessibleName(/, 3 sa$/);

    const stay = screen.getByTestId('city-stay-goreme');
    expect(within(stay).getByText('Göreme')).toBeOnTheScreen();
    expect(screen.queryByText(/₺|bütçe/i)).toBeNull();
    expect(screen.getByTestId('city-stay-uchisar')).toBeOnTheScreen();

    expect(screen.getByRole('header', { name: 'Ne yenir, ne içilir?' })).toBeOnTheScreen();
    expect(
      within(screen.getByTestId('city-dish-testi-kebabi')).getByText('Testi kebabı'),
    ).toBeOnTheScreen();
    expect(screen.getByRole('header', { name: 'İçecekler' })).toBeOnTheScreen();
    expect(screen.getByTestId('city-dish-wine')).toBeOnTheScreen();
  });

  it('looks up a well-known restaurant in the maps app', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await renderApp('/city/istanbul');
    const place = await screen.findByTestId('city-restaurant-pandeli');
    expect(place).toHaveAccessibleName(/^Pandeli, Restoran · Mısır Çarşısı, /);
    await fireEvent.press(place);
    expect(openURL).toHaveBeenCalledWith(
      `https://maps.apple.com/?q=${encodeURIComponent('Pandeli, İstanbul')}`,
    );
  });

  it('says the best seasons and the recommended stay in words', async () => {
    await renderApp('/city/bodrum');
    expect(await screen.findByLabelText('En iyi dönem: Yaz (Haz – Ağu)')).toBeOnTheScreen();
    expect(screen.getByLabelText('Önerilen süre: 4–7 gün')).toBeOnTheScreen();
  });

  it('opens an experience from its poster', async () => {
    await renderApp('/city/bodrum');
    await fireEvent.press(await screen.findByTestId('city-sight-bodrum-castle'));
    expect(screen).toHavePathname('/experience/bodrum-castle');
  });

  it('leaves out vibes the city does not offer', async () => {
    useSelectionStore.setState({ selectedVibes: ['sea'] });
    await renderApp('/city/kapadokya');
    expect(await screen.findAllByTestId(/^city-vibe-/)).not.toHaveLength(0);
    expect(screen.queryByTestId('city-vibe-sea')).toBeNull();
  });

  it('keeps the back button and the city name in a bar pinned over the photo', async () => {
    await renderApp('/city/kapadokya');
    expect(
      await screen.findByTestId('collapsing-header-title', { includeHiddenElements: true }),
    ).toHaveTextContent('Kapadokya');
    expect(screen.getByRole('button', { name: 'Geri' })).toBeOnTheScreen();
    expect(screen.getByTestId('city-save')).toBeOnTheScreen();
  });

  it('goes back to the tabs under a city opened from a link', async () => {
    await renderApp('/city/kas');
    await fireEvent.press(await screen.findByRole('button', { name: 'Geri' }));
    expect(screen).toHavePathname('/');
  });
});

describe('route detail', () => {
  it('switches days, draws the day path and opens a stop experience', async () => {
    await renderApp('/route/kas-slow-coast');
    expect(await screen.findByRole('header', { name: /^1\. gün · / })).toBeOnTheScreen();
    expect(within(screen.getByTestId('route-map')).getByTestId('map-polyline')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: '2. gün' }));
    expect(screen.getByRole('header', { name: /^2\. gün · / })).toBeOnTheScreen();
    expect(screen.getByLabelText(/^1\. durak: Üçağız/)).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: /^1\. durak: Üçağız/ }));
    expect(screen).toHavePathname('/experience/kas-kekova-kayak');
    const map = await screen.findByTestId('experience-map');
    expect(within(map).getAllByTestId('map-marker')).toHaveLength(1);
  });
});
