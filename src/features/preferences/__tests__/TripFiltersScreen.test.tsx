import { fireEvent, screen } from '@testing-library/react-native';

import { DESTINATION_AREAS } from '@/data/schemas';
import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

const filters = () => useSelectionStore.getState().filters;

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: ['sea'], preferences: {}, filters: {} });
});

describe('area step', () => {
  it('narrows the area from all to home or abroad, keeping at least one region', async () => {
    await renderApp('/trip');
    expect(
      await screen.findByRole('header', { name: 'Nereye gitmek istersin?' }),
    ).toBeOnTheScreen();
    expect(screen.getByTestId('filters-scope-all')).toBeSelected();
    expect(screen.queryByTestId('filters-area-europe')).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Yurt dışı' }));
    expect(filters().areas).toEqual(DESTINATION_AREAS.filter((area) => area !== 'domestic'));
    for (const area of filters().areas ?? []) {
      if (area !== 'europe') {
        await fireEvent.press(screen.getByTestId(`filters-area-${area}`));
      }
    }
    expect(filters().areas).toEqual(['europe']);
    await fireEvent.press(screen.getByRole('button', { name: 'Avrupa' }));
    expect(filters().areas).toEqual(['europe']);
    await fireEvent.press(screen.getByRole('button', { name: 'Asya' }));
    expect(filters().areas).toEqual(['europe', 'asia']);

    await fireEvent.press(screen.getByRole('button', { name: 'Yurt içi' }));
    expect(filters().areas).toEqual(['domestic']);
    expect(screen.queryByTestId('filters-area-europe')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Tümü' }));
    expect(filters()).toEqual({});
  });

  it('shows how many places are left and goes on to results', async () => {
    await renderApp('/trip');
    expect(await screen.findByText(/^Bu seçimlere uyan \d+ yer var$/)).toBeOnTheScreen();
    expect(screen.queryByText(/bütçe|₺/i)).toBeNull();

    await fireEvent.press(screen.getByTestId('filters-show'));
    expect(screen).toHavePathname('/explore');
  });
});
