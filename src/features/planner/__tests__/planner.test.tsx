import { Linking, Share } from 'react-native';

import { fireEvent, screen, within } from '@testing-library/react-native';

import { selectDraft, useJourneyStore, useSelectionStore, useSettingsStore } from '@/store';
import { firstOf, renderApp } from '@/test';

function totalAmount(): number {
  const [text] = screen.getByTestId('plan-total').children;
  return typeof text === 'string' ? Number(text.replace(/\D/g, '')) : Number.NaN;
}

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true, language: null, themePreference: 'system' });
  useSelectionStore.setState({ selectedVibes: [], preferences: {}, filters: {} });
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
});

describe('trip calculator', () => {
  it('reprices the trip as people, stay and transport change', async () => {
    await renderApp('/city/kapadokya');
    await screen.findByTestId('plan-total');
    const start = totalAmount();

    await fireEvent.press(screen.getByTestId('plan-stay-luxury'));
    const luxury = totalAmount();
    expect(luxury).toBeGreaterThan(start);

    await fireEvent.press(screen.getByTestId('plan-travelers-4'));
    expect(totalAmount()).toBeGreaterThan(luxury);

    await fireEvent.press(screen.getByTestId('plan-transport-flight'));
    expect(selectDraft(useJourneyStore.getState(), 'kapadokya').options).toEqual({
      stay: 'luxury',
      travelers: 4,
      transport: 'flight',
    });
  });

  it('says live whether the plan fits the budget', async () => {
    useSelectionStore.setState({ filters: { budgetAmount: 15_000 } });
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-stay-economy'));
    expect(
      within(screen.getByTestId('plan-budget-fit')).getByText('Bütçene uyuyor'),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('plan-stay-luxury'));
    await fireEvent.press(screen.getByTestId('plan-transport-flight'));
    expect(
      within(screen.getByTestId('plan-budget-fit')).getByText('Bütçeni aşıyor'),
    ).toBeOnTheScreen();
  });

  it('asks for a budget when none was given', async () => {
    await renderApp('/city/kapadokya');
    expect(await screen.findByText(/bir bütçe girersen/)).toBeOnTheScreen();
  });
});

describe('trip plan', () => {
  it('splits the days into parts of the day, and takes a stop out and back', async () => {
    await renderApp('/city/kapadokya');
    expect(await screen.findByText('1. Gün · Balon ve Göreme')).toBeOnTheScreen();
    expect(screen.getAllByText('SABAH').length).toBeGreaterThan(0);

    expect(screen.queryByTestId('plan-remove-d1-s1')).toBeNull();
    await fireEvent.press(screen.getByTestId('plan-edit'));
    await fireEvent.press(screen.getByTestId('plan-remove-d1-s1'));
    expect(screen.queryByTestId('plan-stop-d1-s1')).toBeNull();
    expect(screen.getByText('Plandan çıkardıkların')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('plan-restore-d1-s1'));
    expect(screen.getByTestId('plan-stop-d1-s1')).toBeOnTheScreen();
  });

  it('switches route and starts it with every stop', async () => {
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    await fireEvent.press(screen.getByTestId('plan-remove-d1-s1'));
    await fireEvent.press(screen.getByTestId('plan-route-kapadokya-valleys'));
    expect(selectDraft(useJourneyStore.getState(), 'kapadokya')).toMatchObject({
      routeId: 'kapadokya-valleys',
      removedStopIds: [],
    });
  });

  it('moves a stop, and the hours stay with the day', async () => {
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    const times = () =>
      screen
        .getAllByTestId(/^plan-stop-d1-/)
        .map((row) => within(row).getAllByText(/^\d\d:\d\d$/)[0]?.children[0]);
    const before = times();
    expect(screen.getByTestId('plan-up-d1-s1')).toBeDisabled();

    await fireEvent.press(screen.getByTestId('plan-down-d1-s1'));
    expect(screen.getAllByTestId(/^plan-stop-d1-/)[0]).toHaveProp('testID', 'plan-stop-d1-s2');
    expect(times()).toEqual(before);
  });

  it('adds a place from another route of the city, then takes it out', async () => {
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    await fireEvent.press(screen.getByTestId('plan-add-1'));
    const chip = firstOf(screen.getAllByTestId(/^plan-add-1-/));
    const name = String(chip.props['accessibilityLabel']);
    await fireEvent.press(chip);
    const added = screen.getByTestId(/^plan-stop-kapadokya-.+\//);
    expect(within(added).getByText(name)).toBeOnTheScreen();
    expect(within(added).getByText(/^Senin eklediğin · /)).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name })).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: `${name} durağını plandan çıkar` }));
    expect(screen.queryByTestId(/^plan-stop-kapadokya-.+\//)).toBeNull();
    expect(screen.getByRole('button', { name })).toBeOnTheScreen();
  });

  it.each([
    [undefined, 5],
    [2, 2],
    [7, 7],
  ])('plans as many days as the budget counts (chosen: %s)', async (durationDays, days) => {
    useSelectionStore.setState({
      preferences: durationDays === undefined ? {} : { durationDays },
    });
    await renderApp('/city/tokyo');
    expect(await screen.findByText(new RegExp(` · ${days} gün, `))).toBeOnTheScreen();
    expect(screen.getAllByText(/^\d\. Gün · /)).toHaveLength(days);
    expect(screen.queryAllByText(/^Gezin \d gün\. /)).toHaveLength(days > 2 ? 1 : 0);
  });

  it('takes a stop out of a day that comes from another route', async () => {
    await renderApp('/city/tokyo');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    const remove = firstOf(screen.getAllByTestId(/^plan-remove-tokyo-/));
    const key = String(remove.props['testID']).replace('plan-remove-', '');
    await fireEvent.press(remove);
    expect(screen.queryByTestId(`plan-stop-${key}`)).toBeNull();
    await fireEvent.press(screen.getByTestId(`plan-restore-${key}`));
    expect(screen.getByTestId(`plan-stop-${key}`)).toBeOnTheScreen();
  });

  it('ticks off the packing list', async () => {
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-tab-packing'));
    const progress = screen.getByTestId('plan-packing-progress');
    expect(progress).toHaveTextContent(/^0\/\d+ hazır$/);

    await fireEvent.press(screen.getByTestId('plan-pack-charger'));
    expect(screen.getByTestId('plan-pack-charger')).toBeChecked();
    expect(screen.getByTestId('plan-packing-progress')).toHaveTextContent(/^1\/\d+ hazır$/);
  });
});

describe('plan action bar', () => {
  it('adds the plan as shaped to My Journey, then opens it', async () => {
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    await fireEvent.press(screen.getByTestId('plan-remove-d1-s1'));
    await fireEvent.press(screen.getByRole('button', { name: 'Yolculuğuma ekle' }));
    expect(useJourneyStore.getState().activeCityId).toBe('kapadokya');
    expect(selectDraft(useJourneyStore.getState(), 'kapadokya')).toMatchObject({
      routeId: 'kapadokya-sunrise',
      removedStopIds: ['d1-s1'],
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Yolculuğumda' }));
    expect(screen).toHavePathname('/journey');
  });

  it("opens the city in the device's maps app", async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-open-map'));
    expect(openURL).toHaveBeenCalledWith(expect.stringContaining('maps.apple.com/?ll=38.'));
    openURL.mockRestore();
  });

  it('shares the plan as text', async () => {
    const share = jest
      .spyOn(Share, 'share')
      .mockResolvedValue({ action: Share.sharedAction, activityType: undefined });
    await renderApp('/city/kapadokya');
    await fireEvent.press(await screen.findByTestId('plan-edit'));
    await fireEvent.press(screen.getByTestId('plan-remove-d1-s1'));
    await fireEvent.press(screen.getByTestId('plan-share'));
    const [content] = share.mock.calls[0] ?? [];
    const message = content !== undefined && 'message' in content ? content.message : '';
    expect(message).toContain('Kapadokya gezi planım');
    expect(message).toContain('Bütçe: ');
    expect(message).toContain('• Sabah: 10:30 Göreme Açık Hava Müzesi');
    expect(message).not.toContain('Balon kalkış alanı');
    share.mockRestore();
  });
});

describe('My Journey tab', () => {
  it('shows the plan, the budget left and the packing done', async () => {
    useSelectionStore.setState({ filters: { budgetAmount: 50_000 } });
    useJourneyStore.setState({
      activeCityId: 'kapadokya',
      drafts: {
        kapadokya: {
          options: { travelers: 2, stay: 'economy' },
          routeId: 'kapadokya-sunrise',
          removedStopIds: ['d1-s1'],
          dayOrder: {},
          packedItemIds: ['charger', 'medicine'],
        },
      },
    });
    await renderApp('/journey');
    expect(await screen.findByRole('header', { name: 'Kapadokya' })).toBeOnTheScreen();
    expect(screen.getByText(/^2 kişi · Ekonomik · /)).toBeOnTheScreen();
    expect(within(screen.getByTestId('plan-budget-fit')).getByText(/artıyor/)).toBeOnTheScreen();
    expect(screen.getByText('4 durak')).toBeOnTheScreen();
    expect(screen.queryByTestId('plan-remove-d1-s2')).toBeNull();
    expect(screen.getByTestId('plan-packing-progress')).toHaveTextContent(/^2\/\d+ hazır$/);

    await fireEvent.press(screen.getByRole('button', { name: 'Planı düzenle' }));
    expect(screen).toHavePathname('/city/kapadokya');
  });

  it('can remove the journey', async () => {
    useJourneyStore.setState({ activeCityId: 'kapadokya', drafts: {} });
    await renderApp('/journey');
    await fireEvent.press(await screen.findByRole('button', { name: 'Yolculuğu kaldır' }));
    expect(await screen.findByText('Henüz bir yolculuk eklemedin')).toBeOnTheScreen();
  });
});
