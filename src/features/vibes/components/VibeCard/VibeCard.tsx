import { memo, useCallback } from 'react';

import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { useContentTranslation } from '@/lib';
import { Text } from '@/shared/ui';
import { haptics, isIconName } from '@/shared/utils';
import { getVibeColor, useAppTheme, useThemedStyles } from '@/theme';

import { useVibeCardAnimation } from './useVibeCardAnimation';

import { makeStyles } from './VibeCard.styles';

import type { Vibe } from '@/data';
import type { ToggleVibeResult } from '@/store';

export type VibeCardProps = {
  vibe: Vibe;
  /** 1-based pick order, or null when not selected. */
  order: number | null;
  onToggle: (vibeId: string) => ToggleVibeResult;
};

function VibeCardComponent({ vibe, order, onToggle }: VibeCardProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isSelected = order !== null;
  const vibeColor = getVibeColor(vibe.colorToken);
  const { animatedStyle, shake } = useVibeCardAnimation(isSelected, vibeColor.tint);
  const title = tc(vibe.titleKey);

  const handlePress = useCallback(() => {
    if (onToggle(vibe.id) === 'limitReached') {
      haptics.warning();
      shake();
    } else {
      haptics.light();
    }
  }, [onToggle, vibe.id, shake]);

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          isSelected ? `${title}, ${t('vibes.selection.priority', { order })}` : title
        }
        accessibilityHint={t('vibes.selection.cardHint')}
        accessibilityState={{ selected: isSelected }}
        onPress={handlePress}
        testID={`vibe-${vibe.id}`}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <View style={styles.topRow}>
          <Ionicons
            name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
            size={theme.sizes.iconLg}
            color={isSelected ? vibeColor.onGradient : vibeColor.tint}
          />
          {isSelected && (
            <View style={styles.badge} importantForAccessibility="no-hide-descendants">
              <Text variant="label" color="primary">
                {order}
              </Text>
            </View>
          )}
        </View>
        <Text variant="h3" color={isSelected ? 'onPrimary' : 'primary'}>
          {title}
        </Text>
        <Text variant="caption" color={isSelected ? 'onPrimary' : 'secondary'} numberOfLines={3}>
          {tc(vibe.descriptionKey)}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

/** Memoised: only the cards whose selection changes re-render. */
export const VibeCard = memo(VibeCardComponent);
