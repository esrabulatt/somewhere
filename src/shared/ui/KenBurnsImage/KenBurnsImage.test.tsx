import { screen } from '@testing-library/react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { renderWithProviders } from '@/test';

import { KenBurnsImage } from './KenBurnsImage';

import type * as Reanimated from 'react-native-reanimated';

jest.mock('react-native-reanimated', () => {
  const actual = jest.requireActual<typeof Reanimated>('react-native-reanimated');
  return {
    __esModule: true,
    ...actual,
    default: actual.default,
    useReducedMotion: jest.fn(() => false),
  };
});

const mockedUseReducedMotion = jest.mocked(useReducedMotion);
const SOURCE = { uri: 'https://example.com/cover.jpg' };

describe('KenBurnsImage', () => {
  it('is decorative: hidden from screen readers', async () => {
    await renderWithProviders(<KenBurnsImage source={SOURCE} testID="cover" />);
    expect(screen.queryByTestId('cover')).toBeNull();
    expect(screen.getByTestId('cover', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('stays still when reduced motion is on', async () => {
    mockedUseReducedMotion.mockReturnValue(true);
    await renderWithProviders(<KenBurnsImage source={SOURCE} testID="still" />);
    expect(screen.getByTestId('still', { includeHiddenElements: true }).props).toMatchObject({
      jestAnimatedStyle: { value: { transform: [{ scale: 1 }, { translateX: 0 }] } },
    });
  });
});
