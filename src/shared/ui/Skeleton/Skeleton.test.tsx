import { screen } from '@testing-library/react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { renderWithProviders } from '@/test';

import { Skeleton } from './Skeleton';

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

describe('Skeleton', () => {
  it('is hidden from screen readers', async () => {
    await renderWithProviders(<Skeleton height={120} testID="skeleton" />);
    expect(screen.queryByTestId('skeleton')).toBeNull();
    expect(screen.getByTestId('skeleton', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('renders statically when reduced motion is on', async () => {
    mockedUseReducedMotion.mockReturnValue(true);
    await renderWithProviders(<Skeleton width={80} height={16} radius="pill" testID="static" />);
    expect(screen.getByTestId('static', { includeHiddenElements: true })).toBeOnTheScreen();
  });
});
