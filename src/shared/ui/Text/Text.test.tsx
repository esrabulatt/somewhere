import { screen } from '@testing-library/react-native';

import { i18next } from '@/lib';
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

  it('sets the editorial cover title as spaced capitals and a header', async () => {
    await renderWithProviders(
      <>
        <Text variant="eyebrow" color="onImage">
          Nereye değil, nasıl
        </Text>
        <Text variant="hero" color="onImage">
          Seyahatin ruhu
        </Text>
      </>,
    );
    const title = screen.getByRole('header', { name: 'Seyahatin ruhu' });
    expect(title).toHaveTextContent('SEYAHATİN RUHU');
    expect(title).toHaveStyle({ color: '#F7F5F0' });
    expect(screen.getByRole('text', { name: 'Nereye değil, nasıl' })).toHaveTextContent(
      'NEREYE DEĞİL, NASIL',
    );
  });

  it('uses the English capitals in English', async () => {
    await i18next.changeLanguage('en');
    await renderWithProviders(<Text variant="hero">The soul of travel</Text>);
    expect(screen.getByRole('header', { name: 'The soul of travel' })).toHaveTextContent(
      'THE SOUL OF TRAVEL',
    );
    await i18next.changeLanguage('tr');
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
