import { fireEvent, screen } from '@testing-library/react-native';

import { QueryView, Text } from '@/shared/ui';
import { renderWithProviders } from '@/test';

import type { QueryViewSource } from '@/shared/ui';

function renderView(query: QueryViewSource<string[] | null>) {
  return renderWithProviders(
    <QueryView
      query={query}
      loading={<Text>skeleton</Text>}
      empty={<Text>nothing here</Text>}
      isEmpty={(items) => items.length === 0}
    >
      {(items) => <Text>{items.join(', ')}</Text>}
    </QueryView>,
  );
}

const base = { isError: false, refetch: jest.fn() };

describe('QueryView', () => {
  it('announces loading while there is no data', async () => {
    await renderView({ ...base, data: undefined });
    expect(screen.getByRole('progressbar', { name: 'Yükleniyor' })).toBeOnTheScreen();
    expect(screen.getByText('skeleton')).toBeOnTheScreen();
  });

  it('shows a friendly error with a retry button', async () => {
    const refetch = jest.fn();
    await renderView({ data: undefined, isError: true, refetch });
    await fireEvent.press(screen.getByRole('button', { name: 'Tekrar dene' }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it('shows the empty state for null and for empty data', async () => {
    await renderView({ ...base, data: null });
    expect(screen.getByText('nothing here')).toBeOnTheScreen();
    await renderView({ ...base, data: [] });
    expect(screen.getAllByText('nothing here')).not.toHaveLength(0);
  });

  it('renders the data, even if a later refetch failed', async () => {
    await renderView({ ...base, data: ['Kaş', 'Bodrum'], isError: true });
    expect(screen.getByText('Kaş, Bodrum')).toBeOnTheScreen();
  });
});
