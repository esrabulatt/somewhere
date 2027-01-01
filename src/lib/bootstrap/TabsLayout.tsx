import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { useSettingsStore } from '@/store';
import { darkTheme, useAppTheme } from '@/theme';

import { FloatingTabBar } from './FloatingTabBar';

import type { IconName } from '@/shared/types';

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

/**
 * The tabs are the root anchor, so they stay reachable on first render; until onboarding
 * is done they hand over to it instead of showing.
 */
export function TabsLayout() {
  const { t } = useTranslation();
  const { colors, sizes } = useAppTheme();
  const hasSeenOnboarding = useSettingsStore((state) => state.hasSeenOnboarding);
  if (!hasSeenOnboarding) {
    return <Redirect href={ROUTES.onboarding} />;
  }
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            // The home screen is always dark, whatever the app theme.
            ...(tab.name === 'index' && {
              sceneStyle: { backgroundColor: darkTheme.colors.background },
            }),
            title: t(tab.titleKey),
            tabBarButtonTestID: `tab-${tab.name}`,
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? tab.activeIcon : tab.icon}
                size={sizes.iconMd}
                color={typeof color === 'string' ? color : colors.textMuted}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
