import { fireEvent, screen } from '@testing-library/react-native';

import { useSelectionStore } from '@/store';
import { renderWithProviders } from '@/test';

import { TripFiltersPanel } from '../components/TripFiltersPanel';

const filters = () => useSelectionStore.getState().filters;

beforeEach(() => {
  useSelectionStore.setState({ selectedVibes: [], preferences: {}, filters: {} });
});

describe('TripFiltersPanel', () => {
  it('reads a typed budget as whole lira and shows it grouped', async () => {
    await renderWithProviders(<TripFiltersPanel />);
    const input = screen.getByLabelText('Kişi başı toplam bütçe');
    await fireEvent.changeText(input, '20000');
    expect(filters().budgetAmount).toBe(20000);
    expect(input).toHaveDisplayValue('20.000');
  });

  it('ignores an out-of-range amount and clears when emptied', async () => {
    useSelectionStore.setState({ filters: { budgetAmount: 20000 } });
    await renderWithProviders(<TripFiltersPanel />);
    const input = screen.getByTestId('filters-budget');
    await fireEvent.changeText(input, '999999999');
    expect(filters().budgetAmount).toBe(20000);
    await fireEvent.changeText(input, '0');
    expect(filters().budgetAmount).toBe(20000);
    await fireEvent.changeText(input, '');
    expect(filters().budgetAmount).toBeUndefined();
  });

  it('toggles destination areas', async () => {
    await renderWithProviders(<TripFiltersPanel />);
    await fireEvent.press(screen.getByRole('button', { name: 'Balkanlar' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Avrupa' }));
    expect(filters().areas).toEqual(['balkans', 'europe']);
    expect(screen.getByRole('button', { name: 'Balkanlar' })).toBeSelected();
  });
});
