import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Text } from '../Text';
import { Header } from './Header';

describe('Header', () => {
  it('shows title, subtitle and a translated back button', async () => {
    const onBackPress = jest.fn();
    await renderWithProviders(
      <Header title="Kaş" subtitle="Türkiye" onBackPress={onBackPress} right={<Text>Sağ</Text>} />,
    );
    expect(screen.getByRole('header', { name: 'Kaş' })).toBeOnTheScreen();
    expect(screen.getByText('Türkiye')).toBeOnTheScreen();
    expect(screen.getByText('Sağ')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Geri' }));
    expect(onBackPress).toHaveBeenCalledTimes(1);
  });

  it('omits the back button when there is no handler', async () => {
    await renderWithProviders(<Header />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
