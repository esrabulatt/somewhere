import { View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { haptics } from '@/shared/utils';
import { NightTheme, useAppTheme, useThemedStyles } from '@/theme';

import { TabItem } from './TabItem';

import { makeStyles } from './FloatingTabBar.styles';

import type { BottomTabBarProps } from 'expo-router/js-tabs';

/** The home screen: always dark, and its own button sits right above the bar. */
const HOME = 'index';

function Bar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { colors, sizes, spacing } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isHome = state.routes[state.index]?.name === HOME;
  return (
    <View style={[styles.root, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
      {!isHome && (
        <LinearGradient
          colors={[`${colors.background}00`, colors.background]}
          style={styles.fade}
          pointerEvents="none"
        />
      )}
      <View style={styles.pill} accessibilityRole="tablist" testID="tab-bar">
        {state.routes.map((route, index) => {
          const options = descriptors[route.key]?.options;
          const isFocused = state.index === index;
          return (
            <TabItem
              key={route.key}
              label={options?.title ?? route.name}
              isFocused={isFocused}
              renderIcon={(color) =>
                options?.tabBarIcon?.({ focused: isFocused, color, size: sizes.iconMd })
              }
              onPress={() => {
                const event = emitter.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!isFocused && !event.defaultPrevented) {
                  haptics.light();
                  navigateToTab(route.key);
                }
              }}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              {...(options?.tabBarButtonTestID !== undefined && {
                testID: options.tabBarButtonTestID,
              })}
            />
          );
        })}
      </View>
    </View>
  );
}

/** The tab bar: a floating pill whose open tab widens to show its name. */
export function FloatingTabBar(props: BottomTabBarProps) {
  const isHome = props.state.routes[props.state.index]?.name === HOME;
  return isHome ? (
    <NightTheme>
      <Bar {...props} />
    </NightTheme>
  ) : (
    <Bar {...props} />
  );
}
