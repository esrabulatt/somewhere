import { screen, within } from '@testing-library/react-native';

import { mockDataset } from '@/data/mock';
import { EXPERIENCE_ACCESS, STOP_ACCESS } from '@/data/mock/placeAccess';
import { useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {}, filters: {} });
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
});

describe('travel times on the screens', () => {
  it('shows them between the stops of a plan, and says they are estimates', async () => {
    await renderApp('/city/rome');
    const legs = await screen.findAllByTestId(/^plan-leg-/);
    expect(legs[0]).toHaveAccessibleName(
      /^Kolezyum – Roma Forumu arası: Yürüyerek .+ dk, Bisikletle .+ dk, Arabayla .+ dk$/,
    );
    expect(screen.getByText('Kolezyum → Roma Forumu')).toBeOnTheScreen();
    expect(screen.queryByTestId('plan-leg-d1-s1')).toBeNull();
    expect(screen.getByText(/^Süreler yaklaşıktır/)).toBeOnTheScreen();
  });

  it('shows them between the stops of a route', async () => {
    await renderApp('/route/kas-slow-coast');
    const leg = await screen.findByTestId('route-leg-d1-s2');
    expect(within(leg).getByText(/^.+ → .+$/)).toBeOnTheScreen();
    expect(within(leg).getByText('Tekneyle gidilir')).toBeOnTheScreen();
    expect(screen.queryByTestId('route-leg-d1-s1')).toBeNull();
  });

  it('shows them from the city centre to an experience', async () => {
    await renderApp('/experience/kas-kaputas');
    expect(await screen.findByText('Şehir merkezi → Kaputaş Plajı')).toBeOnTheScreen();
    expect(screen.getByTestId('experience-travel')).toHaveAccessibleName(
      /^Şehir merkezi – Kaputaş Plajı arası: .*Arabayla 25 dk$/,
    );
  });
});

describe('places a car does not reach', () => {
  it('all exist in the catalogue', () => {
    const stops = new Set(
      mockDataset.routes.flatMap(({ days }) =>
        days.flatMap((day) => day.stops.map((stop) => stop.name)),
      ),
    );
    const experiences = new Set(mockDataset.experiences.map(({ id }) => id));
    expect(Object.keys(STOP_ACCESS).filter((name) => !stops.has(name))).toEqual([]);
    expect(Object.keys(EXPERIENCE_ACCESS).filter((id) => !experiences.has(id))).toEqual([]);
  });
});
