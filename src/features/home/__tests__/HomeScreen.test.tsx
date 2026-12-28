import { fireEvent, screen, waitFor, within } from '@testing-library/react-native';

import { cities } from '@/data/mock/cities';
import { HOME_VIBE_IDS } from '@/shared/constants';
import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp, scrollToExperiences } from '@/test';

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
    expect(screen.getByTestId('globe-region-all')).toBeChecked();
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
    await openHome();
    expect(screen.getByRole('radio', { name: 'Avrupa, 3 şehir' })).toBeOnTheScreen();
    const all = within(screen.getByTestId('globe-region-all'));
    expect(all.getByText(`${cities.length} şehir`)).toBeOnTheScreen();
    const soon = within(screen.getByTestId('globe-region-africa'));
    expect(soon.getByText('Yakında')).toBeOnTheScreen();
  });

  it('narrows a continent to a subregion, and back to anywhere', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-region-europe'));
    expect(filters().areas).toEqual(['europe', 'balkans']);
    expect(screen.getByTestId('globe-subregion-europe')).toBeChecked();

    await fireEvent.press(screen.getByTestId('globe-subregion-balkans'));
    expect(filters().areas).toEqual(['balkans']);
    expect(screen.getByTestId('globe-region-europe')).toBeChecked();
    expect(screen.getByTestId('globe-subregion-europe')).not.toBeChecked();
    expect(screen.getByTestId('globe-pin-balkans')).toBeSelected();

    await fireEvent.press(screen.getByTestId('globe-region-all'));
    expect(filters()).toEqual({});
    expect(screen.queryByTestId('globe-callout')).toBeNull();
  });

  it('chooses the same region from a pin, and explores it', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-pin-europe'));
    expect(screen.getByTestId('globe-region-europe')).toBeChecked();
    const callout = await screen.findByTestId('globe-callout');
    expect(within(callout).getByRole('header', { name: 'Avrupa' })).toBeOnTheScreen();
    expect(within(callout).getByText(/^\d+ rota · 3 şehir$/)).toBeOnTheScreen();
    expect(within(callout).getByText(/^Kişi başı ₺[\d.]+'den başlayan$/)).toBeOnTheScreen();

    await fireEvent.press(within(callout).getByTestId('globe-explore'));
    expect(screen).toHavePathname('/region/europe');
    expect(await screen.findByTestId('region-city-lisbon')).toBeOnTheScreen();
    expect(screen.getByTestId('region-city-kotor')).toBeOnTheScreen();
  });

  it('says a region without cities is coming soon', async () => {
    await openHome();
    await fireEvent.press(screen.getByRole('radio', { name: 'Afrika, yakında' }));
    expect(await screen.findByText('Henüz rota yok; yakında burada.')).toBeOnTheScreen();
    expect(screen.getByTestId('globe-explore')).toBeDisabled();
  });

  it('closes the callout on a tap away from the pins and keeps the region', async () => {
    await openHome();
    await fireEvent.press(screen.getByTestId('globe-region-asia'));
    expect(await screen.findByTestId('globe-callout')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('globe-surface'), {
      nativeEvent: { locationX: 0, locationY: 0 },
    });
    expect(screen.queryByTestId('globe-callout')).toBeNull();
    expect(screen.getByTestId('globe-region-asia')).toBeChecked();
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
