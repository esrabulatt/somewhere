import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { ImageScrim } from './ImageScrim';

describe('ImageScrim', () => {
  it('covers the photo without catching touches or reaching screen readers', async () => {
    await renderWithProviders(<ImageScrim testID="scrim" />);
    expect(screen.queryByTestId('scrim')).toBeNull();
    const scrim = screen.getByTestId('scrim', { includeHiddenElements: true });
    expect(scrim).toHaveStyle({ position: 'absolute', pointerEvents: 'none' });
  });
});
