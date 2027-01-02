import { fireEvent, screen } from '@testing-library/react-native';
import * as Sharing from 'expo-sharing';

import { daysBetween, toIsoDate } from '@/shared/utils';
import { captureRef } from '@/shared/utils/captureView';
import { selectDraft, useJourneyStore, useSettingsStore } from '@/store';
import { firstOf, renderApp, renderWithProviders } from '@/test';

import { MonthCalendar } from '../components/MonthCalendar';

jest.mock('@/shared/utils/captureView', () => ({ captureRef: jest.fn() }));
jest.mock('expo-sharing', () => ({ shareAsync: jest.fn() }));

const capture = jest.mocked(captureRef);
const draft = () => selectDraft(useJourneyStore.getState(), 'kas');

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true });
  useJourneyStore.setState({ activeCityId: 'kas', drafts: {} });
});

describe('trip date', () => {
  it('is picked on the calendar, counted down to and removed', async () => {
    await renderApp('/journey');
    await fireEvent.press(await screen.findByTestId('trip-date-pick'));
    await fireEvent.press(screen.getByRole('button', { name: 'Sonraki ay' }));
    const day = firstOf(screen.getAllByTestId(/^trip-day-/));
    await fireEvent.press(day);
    const { startDate } = draft();
    const left = daysBetween(toIsoDate(new Date()), startDate ?? '');
    expect(screen.getByText(`${left} gün kaldı`)).toBeOnTheScreen();
    expect(screen.queryByTestId('trip-calendar')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('trip-date-remove'));
    expect(draft().startDate).toBeNull();
  });

  it('does not offer days gone by', async () => {
    jest.useFakeTimers({ now: new Date(2027, 2, 15, 12), advanceTimers: true });
    await renderWithProviders(<MonthCalendar value={null} onChange={jest.fn()} />);
    expect(screen.getByTestId('trip-day-2027-03-14')).toBeDisabled();
    expect(screen.getByTestId('trip-day-2027-03-15')).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Önceki ay' })).toBeDisabled();
    jest.useRealTimers();
  });
});

describe('trip card', () => {
  async function openCard() {
    await renderApp('/share-plan');
    const card = await screen.findByTestId('plan-card');
    expect(card).toHaveAccessibleName('Kaş gezi kartı');
    await fireEvent(screen.getByTestId('plan-card-photo'), 'loadEnd');
  }

  it('shares a story-sized picture', async () => {
    capture.mockResolvedValue('/tmp/card.png');
    await openCard();
    await fireEvent.press(await screen.findByTestId('plan-card-share'));
    expect(Sharing.shareAsync).toHaveBeenCalledWith(
      'file:///tmp/card.png',
      expect.objectContaining({ mimeType: 'image/png' }),
    );
  });

  it('says so when the picture cannot be made', async () => {
    capture.mockRejectedValue(new Error('no memory'));
    await openCard();
    await fireEvent.press(await screen.findByTestId('plan-card-share'));
    expect(await screen.findByText(/paylaşılamadı/)).toBeOnTheScreen();
  });
});
