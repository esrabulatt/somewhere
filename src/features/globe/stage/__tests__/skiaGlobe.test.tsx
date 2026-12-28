import { render, screen } from '@testing-library/react-native';
import { useSharedValue } from 'react-native-reanimated';

import { EARTH_SHADER } from '../earthShader';
import { GlobeSphere } from '../GlobeSphere';

const { mockSkiaImage } = jest.requireMock<{ mockSkiaImage: (image: object | null) => void }>(
  '@shopify/react-native-skia',
);

function Globe() {
  const latitude = useSharedValue(30);
  const longitude = useSharedValue(35);
  return <GlobeSphere size={300} glow={20} latitude={latitude} longitude={longitude} />;
}

describe('GlobeSphere', () => {
  afterEach(() => {
    mockSkiaImage(null);
  });

  it('shows a plain sea disc until the photographs load', async () => {
    await render(<Globe />);
    expect(screen.getByTestId('skia-circle')).toBeOnTheScreen();
    expect(screen.queryByTestId('skia-shader')).toBeNull();
  });

  it('draws the Earth with both photographs once they have loaded', async () => {
    mockSkiaImage({ width: () => 1920, height: () => 960 });
    await render(<Globe />);
    expect(screen.getByTestId('skia-shader')).toBeOnTheScreen();
    expect(screen.getAllByTestId('skia-image-shader')).toHaveLength(2);
  });

  it('samples the day and night photographs, in that order', () => {
    expect(EARTH_SHADER.indexOf('uniform shader day')).toBeLessThan(
      EARTH_SHADER.indexOf('uniform shader night'),
    );
    for (const uniform of ['size', 'centre', 'radius', 'halo', 'view', 'light']) {
      expect(EARTH_SHADER).toMatch(new RegExp(`uniform float\\d? ${uniform};`));
    }
  });
});
