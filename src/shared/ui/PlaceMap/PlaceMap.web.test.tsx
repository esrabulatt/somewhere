import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { PlaceMap } from './PlaceMap.web';

const POINT = { id: 'kas', title: 'Kaş', coordinates: { latitude: 36.2, longitude: 29.64 } };

describe('PlaceMap (web)', () => {
  it('shows the map summary instead of a native map', async () => {
    await renderWithProviders(
      <PlaceMap points={[POINT]} accessibilityLabel="Kaş haritası" testID="map" />,
    );
    expect(screen.getByRole('image', { name: 'Kaş haritası' })).toBeOnTheScreen();
    expect(screen.getByText('Harita mobil uygulamada görünür.')).toBeOnTheScreen();
  });

  it('renders nothing without points', async () => {
    await renderWithProviders(<PlaceMap points={[]} accessibilityLabel="Boş" />);
    expect(screen.queryByRole('image')).toBeNull();
  });
});
