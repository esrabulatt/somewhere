import { act, fireEvent, screen } from '@testing-library/react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { useSettingsStore } from '@/store';
import { renderWithProviders } from '@/test';

import { OnboardingScreen } from '../screens/OnboardingScreen';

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
const SECTION_TOP = 2000;
const FRAMES = 100;

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: false, language: null });
  mockedUseReducedMotion.mockReturnValue(false);
});

async function layOutFeelSection() {
  const title = screen.getByRole('header', { name: 'Önce his' });
  const section = screen.getByTestId('landing-section-feel');
  await fireEvent(section, 'layout', {
    nativeEvent: { layout: { x: 0, y: SECTION_TOP, width: 400, height: 600 } },
  });
  return title;
}

describe('OnboardingScreen', () => {
  it('opens on the cover and lists the intro in reading order', async () => {
    await renderWithProviders(<OnboardingScreen />);
    expect(screen.getByRole('header', { name: 'Seyahatin ruhu' })).toBeOnTheScreen();
    expect(screen.getByText('NEREYE DEĞİL, NASIL')).toBeOnTheScreen();
    const headers = screen.getAllByRole('header');
    expect(headers).toHaveLength(5);
    expect(
      ['Seyahatin ruhu', 'Önce his', 'Sana uyan yerler', 'Gün gün plan', 'Hazır olduğunda'].map(
        (name) => headers.findIndex((header) => header === screen.getByRole('header', { name })),
      ),
    ).toEqual([0, 1, 2, 3, 4]);
    expect(screen.queryByText('01')).toBeNull();
    expect(screen.getByText('01', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('keeps a section hidden until it scrolls into view', async () => {
    jest.useFakeTimers();
    await renderWithProviders(<OnboardingScreen />);
    await layOutFeelSection();
    // Reanimated applies style updates on the next frames.
    await act(() => jest.advanceTimersByTime(FRAMES));
    jest.useRealTimers();
    // Reanimated keeps the animated part of a style in this test-only prop.
    expect(screen.getByTestId('landing-section-feel-content').props).toMatchObject({
      jestAnimatedStyle: { value: { opacity: 0, transform: [{ translateY: 24 }] } },
    });
  });

  it('shows every section at once when reduced motion is on', async () => {
    mockedUseReducedMotion.mockReturnValue(true);
    await renderWithProviders(<OnboardingScreen />);
    await layOutFeelSection();
    expect(screen.getByTestId('landing-section-feel-content').props).toMatchObject({
      jestAnimatedStyle: { value: {} },
    });
  });

  it('scrolls past the cover from the scroll cue', async () => {
    await renderWithProviders(<OnboardingScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Kaydır' }));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(false);
  });

  it.each(['Atla', 'Başlayalım'])('finishes onboarding from "%s"', async (name) => {
    await renderWithProviders(<OnboardingScreen />);
    await fireEvent.press(screen.getByRole('button', { name }));
    expect(useSettingsStore.getState().hasSeenOnboarding).toBe(true);
  });
});
