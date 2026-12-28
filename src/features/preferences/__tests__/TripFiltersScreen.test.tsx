import { fireEvent, screen } from '@testing-library/react-native';

import { DESTINATION_AREAS } from '@/data/schemas';
import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

const filters = () => useSelectionStore.getState().filters;

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: ['sea'], preferences: {}, filters: {} });
});

describe('budget and route step', () => {
  it('narrows the area from all to home or abroad, keeping at least one region', async () => {
    await renderApp('/trip');
    expect(await screen.findByRole('header', { name: 'Bütçen ve rotan' })).toBeOnTheScreen();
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

  it('takes a typed budget, shows how many places are left and goes on to results', async () => {
    await renderApp('/trip');
    const slider = await screen.findByRole('adjustable', { name: 'Bütçe kaydırıcısı' });
    expect(slider).toHaveAccessibilityValue({ text: 'Sınır yok' });

    await fireEvent.changeText(screen.getByTestId('filters-budget'), '20000');
    expect(filters().budgetAmount).toBe(20000);
    expect(screen.getByTestId('filters-budget')).toHaveDisplayValue('20.000');
    expect(slider).toHaveAccessibilityValue({ text: '₺20.000' });
    expect(await screen.findByText(/^Bu seçimlere uyan \d+ yer var$/)).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByTestId('filters-budget'), '999999999');
    expect(filters().budgetAmount).toBe(20000);
    await fireEvent.changeText(screen.getByTestId('filters-budget'), '1000');
    expect(
      await screen.findByText(
        'Bu seçimlere uyan yer yok. Bütçeyi artırmayı ya da rotayı genişletmeyi dene.',
      ),
    ).toBeOnTheScreen();
    await fireEvent.changeText(screen.getByTestId('filters-budget'), '');
    expect(filters().budgetAmount).toBeUndefined();

    await fireEvent.press(screen.getByTestId('filters-show'));
    expect(screen).toHavePathname('/explore');
  });
});
