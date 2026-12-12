import { fireEvent, screen } from '@testing-library/react-native';

import { haptics } from '@/shared/utils';
import { renderWithProviders } from '@/test';

import { FavoriteButton } from './FavoriteButton';

describe('FavoriteButton', () => {
  it('saves with a light haptic and announces the unsaved state', async () => {
    const light = jest.spyOn(haptics, 'light').mockImplementation(() => undefined);
    const onToggle = jest.fn();
    await renderWithProviders(<FavoriteButton isSaved={false} onToggle={onToggle} />);
    const button = screen.getByRole('button', { name: 'Kaydet' });
    expect(button).not.toBeSelected();
    await fireEvent.press(button);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(light).toHaveBeenCalledTimes(1);
    light.mockRestore();
  });

  it('offers to remove an item that is already saved', async () => {
    await renderWithProviders(<FavoriteButton isSaved onToggle={jest.fn()} testID="save" />);
    expect(screen.getByTestId('save')).toBeSelected();
    expect(screen.getByRole('button', { name: 'Kayıtlılardan çıkar' })).toBeOnTheScreen();
  });
});
