import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { CoverCaption } from './CoverCaption';

describe('CoverCaption', () => {
  it('sets a short title in capitals under its eyebrow', async () => {
    await renderWithProviders(<CoverCaption eyebrow="Antalya, Türkiye" title="Kaş" />);
    expect(screen.getByRole('header', { name: 'Kaş' })).toHaveTextContent('KAŞ');
    expect(screen.getByText('ANTALYA, TÜRKİYE')).toBeOnTheScreen();
  });

  it('keeps a longer sentence in normal case without an eyebrow', async () => {
    await renderWithProviders(<CoverCaption title="Nasıl hissetmek istersin?" titleVariant="h1" />);
    expect(screen.getByRole('header', { name: 'Nasıl hissetmek istersin?' })).toHaveTextContent(
      'Nasıl hissetmek istersin?',
    );
    expect(screen.queryAllByRole('text')).toHaveLength(0);
  });
});
