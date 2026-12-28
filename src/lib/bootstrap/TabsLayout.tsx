import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { useSettingsStore } from '@/store';
import { darkTheme, useAppTheme } from '@/theme';

import type { IconName } from '@/shared/types';
import type { ColorPalette } from '@/theme';

type TabConfig = {
  name: string;
  titleKey:
    | 'navigation.tabs.discover'
    | 'navigation.tabs.explore'
    | 'navigation.tabs.saved'
    | 'navigation.tabs.journey'
    | 'navigation.tabs.profile';
  icon: IconName;
  activeIcon: IconName;
};

/** The five sections of the guide (§4): Discover, Explore, Saved, My Journey, Profile. */
const TABS: readonly TabConfig[] = [
  {
    name: 'index',
    titleKey: 'navigation.tabs.discover',
    icon: 'compass-outline',
    activeIcon: 'compass',
  },
  {
    name: 'explore',
    titleKey: 'navigation.tabs.explore',
    icon: 'sparkles-outline',
    activeIcon: 'sparkles',
  },
  { name: 'saved', titleKey: 'navigation.tabs.saved', icon: 'heart-outline', activeIcon: 'heart' },
  { name: 'journey', titleKey: 'navigation.tabs.journey', icon: 'map-outline', activeIcon: 'map' },
  {
    name: 'profile',
    titleKey: 'navigation.tabs.profile',
    icon: 'person-circle-outline',
    activeIcon: 'person-circle',
  },
];

const TAB_LABEL_LINE_HEIGHT = 14;

/** The tab bar takes the colours of the screen in front: the home screen is always dark. */
function barColors(colors: ColorPalette) {
  return {
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textMuted,
    tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
    sceneStyle: { backgroundColor: colors.background },
  };
}

const HOME_BAR = barColors(darkTheme.colors);

/**
 * The tabs are the root anchor, so they stay reachable on first render; until onboarding
 * is done they hand over to it instead of showing.
 */
export function TabsLayout() {
  const { t } = useTranslation();
  const { colors, typography, sizes } = useAppTheme();
  const hasSeenOnboarding = useSettingsStore((state) => state.hasSeenOnboarding);
  if (!hasSeenOnboarding) {
    return <Redirect href={ROUTES.onboarding} />;
  }
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        ...barColors(colors),
        tabBarLabelStyle: {
          fontFamily: typography.caption.fontFamily,
          // Room for the tails of ş, ğ and y, which the bar's own label box cuts off.
          lineHeight: TAB_LABEL_LINE_HEIGHT,
          flexShrink: 0,
        },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            ...(tab.name === 'index' && HOME_BAR),
            title: t(tab.titleKey),
            tabBarButtonTestID: `tab-${tab.name}`,
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? tab.activeIcon : tab.icon}
                size={sizes.iconLg}
                color={typeof color === 'string' ? color : colors.textMuted}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
