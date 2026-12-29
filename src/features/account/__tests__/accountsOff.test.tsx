import { screen } from '@testing-library/react-native';

import { useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import type * as Constants from '@/shared/constants';

jest.mock('@/shared/constants', () => ({
  ...jest.requireActual<typeof Constants>('@/shared/constants'),
  IS_ACCOUNTS_ENABLED: false,
}));

beforeEach(() => useSettingsStore.setState({ hasSeenOnboarding: true }));

describe('a released build without a server address', () => {
  it('has no membership on the profile', async () => {
    await renderApp('/profile');
    expect(await screen.findByText('Tema')).toBeOnTheScreen();
    expect(screen.queryByTestId('account-guest')).toBeNull();
  });

  it.each(['/sign-up', '/sign-in', '/forgot-password'])('does not open %s', async (url) => {
    await renderApp(url);
    expect(screen).toHavePathname('/');
  });
});
