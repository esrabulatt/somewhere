import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Text } from '../Text';
import { Card } from './Card';

describe('Card', () => {
  it('renders static content without a button role', async () => {
    await renderWithProviders(
      <Card isMuted isPadded={false}>
        <Text>Kaş</Text>
      </Card>,
    );
    expect(screen.getByText('Kaş')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('becomes an accessible button when it has onPress', async () => {
    const onPress = jest.fn();
    await renderWithProviders(
      <Card onPress={onPress} accessibilityLabel="Kaş, Türkiye" accessibilityHint="Detayı açar">
        <Text>Kaş</Text>
      </Card>,
    );
    const card = screen.getByRole('button', { name: 'Kaş, Türkiye' });
    expect(screen.getByHintText('Detayı açar')).toBe(card);
    await fireEvent.press(card);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
