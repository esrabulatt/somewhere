import { fireEvent, screen } from '@testing-library/react-native';

const HERO_HEIGHT = 640;

/** Scrolls the home screen past the globe, where the button for the next step appears. */
export async function scrollToExperiences() {
  await fireEvent(screen.getByTestId('home-hero'), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: 358, height: HERO_HEIGHT } },
  });
  await fireEvent.scroll(screen.getByTestId('home-scroll'), {
    nativeEvent: { contentOffset: { x: 0, y: HERO_HEIGHT } },
  });
}
