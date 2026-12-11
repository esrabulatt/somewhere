import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { Text } from '../Text';
import { Screen } from './Screen';

describe('Screen', () => {
  it.each(['light', 'dark'] as const)('renders its children in the %s theme', async (theme) => {
    await renderWithProviders(
      <Screen isPadded testID="screen">
        <Text>İçerik</Text>
      </Screen>,
      { theme },
    );
    expect(screen.getByTestId('screen')).toBeOnTheScreen();
    expect(screen.getByText('İçerik')).toBeOnTheScreen();
  });
});
