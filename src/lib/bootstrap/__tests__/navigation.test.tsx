import { fireEvent, screen, within } from '@testing-library/react-native';

import { useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { firstOf, renderApp, scrollToExperiences } from '@/test';

function resetStores({ hasSeenOnboarding }: { hasSeenOnboarding: boolean }) {
  useSettingsStore.setState({ hasSeenOnboarding, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {} });
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
}

describe('first launch', () => {
  beforeEach(() => resetStores({ hasSeenOnboarding: false }));

  it('opens onboarding, even for a deep link', async () => {
    await renderApp('/explore');
    expect(screen).toHavePathname('/onboarding');
    expect(await screen.findByRole('header', { name: 'Seyahatin ruhu' })).toBeOnTheScreen();
  });

  it('remembers that onboarding was completed and moves on to Discover', async () => {
    await renderApp();
    await fireEvent.press(screen.getByRole('button', { name: 'Atla' }));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
    expect(screen).toHavePathname('/');
    expect(await screen.findByText('Bu yolculukta ne arıyorsun?')).toBeOnTheScreen();
  });
});

describe('after onboarding', () => {
  beforeEach(() => resetStores({ hasSeenOnboarding: true }));

  it('never shows onboarding again', async () => {
    await renderApp('/onboarding');
    expect(screen).toHavePathname('/');
  });

  it('goes from vibes through the budget step and the preferences modal to a city', async () => {
    const app = await renderApp();
    await fireEvent.press(await screen.findByTestId('vibe-sea'));
    expect(
      within(screen.getByTestId('vibe-sea-badge', { includeHiddenElements: true })).getByText('1', {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
    expect(screen.getByTestId('vibe-sea')).toBeSelected();
    await scrollToExperiences();
    await fireEvent.press(screen.getByTestId('vibes-continue'));
    expect(screen).toHavePathname('/trip');

    await fireEvent.press(
      await screen.findByRole('button', { name: 'Daha fazla tercih (süre, kiminle, mevsim)' }),
    );
    expect(screen).toHavePathname('/preferences');

    await fireEvent.press(await screen.findByRole('button', { name: 'Yalnız' }));
    await fireEvent.press(screen.getByTestId('preferences-show'));
    expect(useSelectionStore.getState().preferences).toEqual({ travelers: 'solo' });
    expect(screen).toHavePathname('/explore');

    await fireEvent.press(firstOf(await screen.findAllByTestId(/^result-/)));
    expect(app.getPathname()).toMatch(/^\/city\//);
    expect(await screen.findByText('Neden sana uygun?')).toBeOnTheScreen();
  });

  it('asks for a vibe before showing results', async () => {
    await renderApp('/explore');
    expect(await screen.findByText('Önce nasıl hissetmek istediğini seç')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Deneyim seç' }));
    expect(screen).toHavePathname('/');
  });

  it('opens a city from a deep link and saves it', async () => {
    await renderApp('/city/kas');
    const title = await screen.findByRole('header', { name: 'Kaş' });
    expect(title).toHaveTextContent('KAŞ');
    expect(screen.getByText('ANTALYA, TÜRKİYE')).toBeOnTheScreen();
    expect(screen.getByTestId('plan-total')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('city-save'));
    expect(screen.getByRole('button', { name: 'Kayıtlılardan çıkar' })).toBeOnTheScreen();
  });

  it('shows a not-found state for unknown ids and unknown paths', async () => {
    await renderApp('/city/atlantis');
    expect(await screen.findByText('Bu şehri bulamadık')).toBeOnTheScreen();

    await renderApp('/nowhere');
    expect(await screen.findByTestId('not-found')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: "Keşfet'e dön" }));
    expect(screen).toHavePathname('/');
  });

  it('makes a route the journey shown on the My Journey tab', async () => {
    await renderApp('/route/kas-slow-coast');
    await fireEvent.press(await screen.findByTestId('route-set-journey'));
    expect(useJourneyStore.getState().activeCityId).toBe('kas');
    expect(useJourneyStore.getState().drafts.kas?.routeId).toBe('kas-slow-coast');
    expect(screen.getByRole('button', { name: 'Yolculuğun bu rota' })).toBeDisabled();

    await fireEvent.press(screen.getByRole('button', { name: 'Geri' }));
    await fireEvent.press(screen.getByTestId('tab-journey'));
    expect(await screen.findByRole('button', { name: 'Planı düzenle' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Yolculuğu kaldır' }));
    expect(useJourneyStore.getState().activeCityId).toBeNull();
  });

  it('can show onboarding again from the profile', async () => {
    await renderApp('/profile');
    await fireEvent.press(await screen.findByTestId('profile-show-onboarding'));
    expect(screen).toHavePathname('/onboarding');
  });

  it('switches tabs', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('tab-journey'));
    expect(screen).toHavePathname('/journey');
    expect(await screen.findByText('Henüz bir yolculuk eklemedin')).toBeOnTheScreen();
  });
});
