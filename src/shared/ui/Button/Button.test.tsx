import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Button } from './Button';

describe('Button', () => {
  it('renders its label as an accessible button', async () => {
    await renderWithProviders(<Button label="Devam" onPress={jest.fn()} />);
    expect(screen.getByRole('button', { name: 'Devam' })).toBeOnTheScreen();
  });

  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button label="Devam" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Devam' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is disabled and ignores presses when isDisabled is set', async () => {
    const onPress = jest.fn();
    await renderWithProviders(<Button label="Devam" onPress={onPress} isDisabled />);
    const button = screen.getByRole('button', { name: 'Devam' });
    expect(button).toBeDisabled();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('reports a busy state while loading', async () => {
    await renderWithProviders(<Button label="Kaydet" onPress={jest.fn()} isLoading />);
    const button = screen.getByRole('button', { name: 'Kaydet' });
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
  });

  it.each(['secondary', 'ghost'] as const)(
    'renders the %s variant with an icon',
    async (variant) => {
      await renderWithProviders(
        <Button label="Filtre" icon="options-outline" variant={variant} onPress={jest.fn()} />,
      );
      expect(screen.getByRole('button', { name: 'Filtre' })).toBeEnabled();
    },
  );

  it('keeps an unavailable text button clear instead of a grey pill', async () => {
    await renderWithProviders(
      <Button label="Temizle" variant="ghost" onPress={jest.fn()} isDisabled isCompact />,
    );
    expect(screen.getByRole('button', { name: 'Temizle' })).toHaveStyle({
      backgroundColor: 'transparent',
    });
  });

  it('accepts an accessibility hint', async () => {
    await renderWithProviders(
      <Button label="Devam" accessibilityHint="Tercihlere geçer" onPress={jest.fn()} isFullWidth />,
    );
    expect(screen.getByHintText('Tercihlere geçer')).toBeOnTheScreen();
  });
});
