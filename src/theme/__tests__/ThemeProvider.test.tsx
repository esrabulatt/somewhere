import { Text } from 'react-native';

import { render, screen } from '@testing-library/react-native';

import { ThemeProvider, useAppTheme } from '@/theme';

function SchemeProbe() {
  const theme = useAppTheme();
  return <Text>{theme.scheme}</Text>;
}

describe('ThemeProvider', () => {
  it('provides the dark theme when the preference is dark', async () => {
    await render(
      <ThemeProvider preference="dark">
        <SchemeProbe />
      </ThemeProvider>,
    );
    expect(screen.getByText('dark')).toBeOnTheScreen();
  });

  it('defaults to the light theme outside a provider', async () => {
    await render(<SchemeProbe />);
    expect(screen.getByText('light')).toBeOnTheScreen();
  });
});
