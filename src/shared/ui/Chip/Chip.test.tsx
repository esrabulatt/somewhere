import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Chip } from './Chip';

describe('Chip', () => {
  it('exposes its selected state to assistive technology', async () => {
    await renderWithProviders(<Chip label="Deniz" isSelected onPress={jest.fn()} icon="water" />);
    expect(screen.getByRole('button', { name: 'Deniz' })).toBeSelected();
  });

  it('is not selected by default', async () => {
    await renderWithProviders(<Chip label="Tarih" onPress={jest.fn()} />);
    expect(screen.getByRole('button', { name: 'Tarih' })).not.toBeSelected();
  });

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Chip label="Doğa" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Doğa' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is disabled when it has no handler or isDisabled is set', async () => {
    await renderWithProviders(
      <>
        <Chip label="Salt okunur" />
        <Chip label="Kapalı" isDisabled onPress={jest.fn()} accessibilityHint="Seçilemez" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Salt okunur' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Kapalı' })).toBeDisabled();
  });
});
