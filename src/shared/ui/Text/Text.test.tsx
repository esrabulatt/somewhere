import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Text } from './Text';

describe('Text', () => {
  it('marks heading variants as headers', async () => {
    await renderWithProviders(<Text variant="h1">Başlık</Text>);
    expect(screen.getByRole('header', { name: 'Başlık' })).toBeOnTheScreen();
  });

  it('renders body text with a capped font scale', async () => {
    await renderWithProviders(
      <Text color="secondary" isCentered>
        Gövde
      </Text>,
    );
    expect(screen.getByText('Gövde')).toHaveProp('maxFontSizeMultiplier', 1.6);
  });

  it('keeps an explicit accessibility role', async () => {
    await renderWithProviders(
      <Text variant="h2" accessibilityRole="link">
        Bağlantı
      </Text>,
    );
    expect(screen.getByRole('link', { name: 'Bağlantı' })).toBeOnTheScreen();
  });
});
