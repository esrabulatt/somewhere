import { fireEvent, screen, within } from '@testing-library/react-native';

import { useFavoritesStore, useSelectionStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';
import { lightTheme } from '@/theme';

import { activeIndexAt, carouselLayout } from '../components/ResultCarousel/carouselLayout';

describe('carousel layout', () => {
  it('makes a wide card that leaves the neighbours peeking in', () => {
    const { cardWidth, interval } = carouselLayout(lightTheme, 375);
    expect(cardWidth).toBe(300);
    expect(interval).toBe(300 + lightTheme.spacing.md);
  });

  it('caps the card width on tablets', () => {
    expect(carouselLayout(lightTheme, 1024).cardWidth).toBe(420);
  });

  it('finds the centred card and stays within the list', () => {
    expect(activeIndexAt(0, 327, 5)).toBe(0);
    expect(activeIndexAt(340, 327, 5)).toBe(1);
    expect(activeIndexAt(5000, 327, 5)).toBe(4);
    expect(activeIndexAt(-40, 327, 5)).toBe(0);
  });
});

describe('result card', () => {
  it('introduces the city, names the matching experiences and saves it in place', async () => {
    useSettingsStore.setState({ hasSeenOnboarding: true, language: null });
    useFavoritesStore.setState({ ids: { city: [], route: [], experience: [] } });
    useSelectionStore.setState({ selectedVibes: ['sea'], preferences: {}, filters: {} });
    await renderApp('/explore');
    const card = await screen.findByTestId('result-kas');
    expect(within(card).getByText(/^Turkuaz koyları/)).toBeOnTheScreen();
    expect(within(card).getByText('Deniz ve huzur')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Kaş, Kaydet' }));
    expect(useFavoritesStore.getState().ids.city).toEqual(['kas']);
    expect(screen).toHavePathname('/explore');
    expect(screen.getByRole('button', { name: 'Kaş, Kayıtlılardan çıkar' })).toBeSelected();
  });
});

describe('results carousel', () => {
  it('shows which card is in the centre as the user swipes', async () => {
    useSettingsStore.setState({
      hasSeenOnboarding: true,
      language: null,
      themePreference: 'system',
    });
    useSelectionStore.setState({ selectedVibes: ['sea'], preferences: {} });
    await renderApp('/explore');
    const position = await screen.findByTestId('results-position');
    expect(position).toHaveTextContent(/^1 \/ \d+$/);

    const { interval } = carouselLayout(lightTheme, 750);
    await fireEvent(screen.getByTestId('results-carousel'), 'momentumScrollEnd', {
      nativeEvent: { contentOffset: { x: interval, y: 0 } },
    });
    expect(screen.getByTestId('results-position')).toHaveTextContent(/^2 \/ \d+$/);
  });
});
