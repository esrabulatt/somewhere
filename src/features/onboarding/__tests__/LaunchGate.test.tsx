import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

const DISCOVER_TITLE = 'Bir sonraki seyahatinde nasıl hissetmek istersin?';

function seed(hasSeenOnboarding: boolean) {
  useSettingsStore.setState({ hasSeenOnboarding, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
}

describe('LaunchGate', () => {
  it('opens on the moving cover and hides the app behind it until dismissed', async () => {
    seed(true);
    await renderApp('/', { withLaunchCover: true });
    expect(screen.getByRole('header', { name: 'Seyahatin ruhu' })).toBeOnTheScreen();
    expect(screen.queryByText(DISCOVER_TITLE)).toBeNull();

    expect(
      screen.getByText('Keşfetmek için yukarı kaydır', { includeHiddenElements: true }),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Keşfetmeye başla' }));
    await waitFor(() => expect(screen.queryByTestId('launch-cover')).toBeNull());
    expect(await screen.findByText(DISCOVER_TITLE)).toBeOnTheScreen();
  });

  it('leaves the first launch to the onboarding landing', async () => {
    seed(false);
    await renderApp('/', { withLaunchCover: true });
    expect(screen).toHavePathname('/onboarding');
    expect(screen.queryByTestId('launch-cover')).toBeNull();
  });

  it('does not cover a screen opened from a link', async () => {
    seed(true);
    await renderApp('/city/kas', { withLaunchCover: true });
    expect(screen.queryByTestId('launch-cover')).toBeNull();
    expect(await screen.findByRole('header', { name: 'Kaş' })).toBeOnTheScreen();
  });
});
