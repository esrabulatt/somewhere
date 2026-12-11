import { memo, useCallback } from 'react';

import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { Text } from '@/shared/ui';
import { isIconName } from '@/shared/utils';
import { getVibeColor, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './VibeCard.styles';

import type { Vibe } from '@/data';

export type VibeCardProps = {
  vibe: Vibe;
  /** 1-based pick order, or null when not selected. */
  order: number | null;
  onToggle: (vibeId: string) => void;
};

function VibeCardComponent({ vibe, order, onToggle }: VibeCardProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isSelected = order !== null;
  const vibeColor = getVibeColor(vibe.colorToken);
  const title = tc(vibe.titleKey);
  const iconColor = isSelected ? vibeColor.onGradient : vibeColor.tint;
  const handlePress = useCallback(() => onToggle(vibe.id), [onToggle, vibe.id]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isSelected ? `${title}, ${t('vibes.selection.priority', { order })}` : title
      }
      accessibilityHint={t('vibes.selection.cardHint')}
      accessibilityState={{ selected: isSelected }}
      onPress={handlePress}
      testID={`vibe-${vibe.id}`}
      style={({ pressed }) => [
        styles.card,
        isSelected && { backgroundColor: vibeColor.tint, borderColor: vibeColor.tint },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.topRow}>
        <Ionicons
          name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
          size={theme.sizes.iconLg}
          color={iconColor}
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
  );
}

/** Memoised: only the cards whose selection changes re-render. */
export const VibeCard = memo(VibeCardComponent);
