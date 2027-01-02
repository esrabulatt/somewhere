import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { FloatingTabBar } from '../FloatingTabBar';

import type { BottomTabBarProps } from 'expo-router/js-tabs';

const TITLES: Record<string, string> = { index: 'Keşfet', saved: 'Kaydedilenler' };

const route = (name: string) => ({ key: name, name });

function barProps(index: number, defaultPrevented = false) {
  const navigateToTab = jest.fn();
  const props = {
    state: { index, routes: Object.keys(TITLES).map(route) },
    descriptors: Object.fromEntries(
      Object.entries(TITLES).map(([name, title]) => [name, { options: { title } }]),
    ),
    emitter: { emit: () => ({ defaultPrevented }) },
    navigateToTab,
    insets: { top: 0, right: 0, bottom: 34, left: 0 },
  };
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- only what the bar reads
  return { props: props as unknown as BottomTabBarProps, navigateToTab };
}

describe('FloatingTabBar', () => {
  it('names only the open tab on screen, and every tab for screen readers', async () => {
    await renderWithProviders(<FloatingTabBar {...barProps(0).props} />);
    expect(screen.getByText('Keşfet')).toBeOnTheScreen();
    expect(screen.queryByText('Kaydedilenler')).not.toBeOnTheScreen();
    expect(screen.getByRole('tab', { name: 'Keşfet' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'Kaydedilenler' })).not.toBeSelected();
  });

  it('opens another tab, but does not reopen the one in front', async () => {
    const { props, navigateToTab } = barProps(1);
    await renderWithProviders(<FloatingTabBar {...props} />);
    await fireEvent.press(screen.getByRole('tab', { name: 'Kaydedilenler' }));
    expect(navigateToTab).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('tab', { name: 'Keşfet' }));
    expect(navigateToTab).toHaveBeenCalledWith('index');
  });

  it('stays put when a screen handles the press itself', async () => {
    const { props, navigateToTab } = barProps(0, true);
    await renderWithProviders(<FloatingTabBar {...props} />);
    await fireEvent.press(screen.getByRole('tab', { name: 'Kaydedilenler' }));
    expect(navigateToTab).not.toHaveBeenCalled();
  });
});
