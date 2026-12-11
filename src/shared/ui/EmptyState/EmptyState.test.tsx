import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('shows the message and runs its action', async () => {
    const onActionPress = jest.fn();
    await renderWithProviders(
      <EmptyState
        title="Bu kriterlerle eşleşme bulamadık"
        message="Filtreleri değiştirmeyi dene."
        actionLabel="Filtreleri düzenle"
        onActionPress={onActionPress}
      />,
    );
    expect(
      screen.getByRole('header', { name: 'Bu kriterlerle eşleşme bulamadık' }),
    ).toBeOnTheScreen();
    expect(screen.getByText('Filtreleri değiştirmeyi dene.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Filtreleri düzenle' }));
    expect(onActionPress).toHaveBeenCalledTimes(1);
  });

  it('renders without an action button when none is given', async () => {
    await renderWithProviders(<EmptyState title="Henüz kayıt yok" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
