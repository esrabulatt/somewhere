import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('is announced by its label and responds to presses', async () => {
    const onPress = jest.fn();
    await renderWithProviders(
      <IconButton icon="heart-outline" accessibilityLabel="Kaydet" onPress={onPress} isFilled />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Kaydet' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('reports a toggle state when isSelected is given', async () => {
    await renderWithProviders(
      <IconButton icon="heart" accessibilityLabel="Kayıtlı" onPress={jest.fn()} isSelected />,
    );
    expect(screen.getByRole('button', { name: 'Kayıtlı' })).toBeSelected();
  });
});
