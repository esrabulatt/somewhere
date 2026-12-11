import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { ErrorState } from './ErrorState';

describe('ErrorState', () => {
  it('falls back to friendly translated texts and offers a retry', async () => {
    const onRetry = jest.fn();
    await renderWithProviders(<ErrorState onRetry={onRetry} testID="error" />);
    expect(screen.getByText('Bir şeyler ters gitti')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Tekrar dene' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('shows custom texts and no button without onRetry', async () => {
    await renderWithProviders(
      <ErrorState title="Bağlantı yok" message="İnternetini kontrol et." />,
    );
    expect(screen.getByText('Bağlantı yok')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
