import { memo, useCallback } from 'react';

import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { useContentTranslation } from '@/lib';
import { ImageScrim, Text } from '@/shared/ui';
import { haptics, isIconName } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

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

/** A photo card: the vibe's picture, darkened under its text; picked cards get an outline. */
function VibeCardComponent({ vibe, order, onToggle }: VibeCardProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const { colors, sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isSelected = order !== null;
  const { cardStyle, ringStyle, shake } = useVibeCardAnimation(isSelected);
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
    <Animated.View style={[styles.card, cardStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          isSelected ? `${title}, ${t('vibes.selection.priority', { order })}` : title
        }
        accessibilityHint={t('vibes.selection.cardHint')}
        accessibilityState={{ selected: isSelected }}
        onPress={handlePress}
        testID={`vibe-${vibe.id}`}
        style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
      >
        <Image
          source={{ uri: vibe.imageUrl }}
          {...(vibe.blurhash !== undefined && { placeholder: { blurhash: vibe.blurhash } })}
          contentFit="cover"
          transition={motion.durationBase}
          style={styles.image}
          accessible={false}
        />
        <ImageScrim variant="bottom" />
        <View style={styles.content}>
          <View style={styles.topRow}>
            <View style={styles.iconChip}>
              <Ionicons
                name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
                size={sizes.iconMd}
                color={colors.onImage}
              />
            </View>
            {isSelected && (
              <View
                style={styles.badge}
                importantForAccessibility="no-hide-descendants"
                testID={`vibe-${vibe.id}-badge`}
              >
                <Ionicons name="checkmark" size={sizes.iconSm} color={colors.onAccent} />
                <Text variant="label" color="onAccent">
                  {order}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.text}>
            <Text variant="h3" color="onImage" numberOfLines={2}>
              {title}
            </Text>
            <Text variant="caption" color="onImage" numberOfLines={2}>
              {tc(vibe.descriptionKey)}
            </Text>
          </View>
        </View>
      </Pressable>
      <Animated.View style={[styles.ring, ringStyle]} />
    </Animated.View>
  );
}

/** Memoised: only the cards whose selection changes re-render. */
export const VibeCard = memo(VibeCardComponent);
