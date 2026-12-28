import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { useFormatDuration } from '@/shared/hooks';
import { ImageScrim, Text } from '@/shared/ui';
import { isIconName } from '@/shared/utils';
import { getVibeColor, onVibeGlow, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityHighlights.styles';

import type { Experience } from '@/data';
import type { IconName } from '@/shared/types';

function Detail({ icon, text }: { icon: IconName; text: string }) {
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.detail}>
      <Ionicons name={icon} size={sizes.iconSm} color={colors.onImage} />
      <Text variant="caption" color="onImage">
        {text}
      </Text>
    </View>
  );
}

type SightPosterProps = {
  experience: Experience;
  /** Its place in the list, from 1. */
  number: number;
};

/** One thing to see or do as a poster: its photo, number, vibe and what it takes. */
export function SightPoster({ experience, number }: SightPosterProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const formatDuration = useFormatDuration();
  const { sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { data: vibes } = useVibes();
  const vibe = vibes?.find((item) => item.id === experience.vibeIds[0]);
  const title = tc(experience.titleKey);
  const description = tc(experience.descriptionKey);
  const duration = formatDuration(experience.durationMinutes);
  const price = t(`experience.priceLevels.${experience.priceLevel}`);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[title, description, duration, price].join(', ')}
      onPress={() => router.push(ROUTES.experience(experience.id))}
      style={({ pressed }) => [styles.poster, pressed && styles.pressed]}
      testID={`city-sight-${experience.id}`}
    >
      <Image
        source={{ uri: experience.imageUrl }}
        {...(experience.blurhash !== undefined && {
          placeholder: { blurhash: experience.blurhash },
        })}
        contentFit="cover"
        transition={motion.durationBase}
        style={styles.photo}
        accessible={false}
      />
      <ImageScrim variant="bottom" />
      <View style={styles.top}>
        <View style={styles.number}>
          <Text variant="label" color="onImage" maxFontSizeMultiplier={1}>
            {String(number).padStart(2, '0')}
          </Text>
        </View>
        {vibe !== undefined && (
          <View style={[styles.vibe, { backgroundColor: getVibeColor(vibe.colorToken).glow }]}>
            <Ionicons
              name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
              size={sizes.iconMd}
              color={onVibeGlow}
            />
          </View>
        )}
      </View>
      <View style={styles.text}>
        <Text variant="h3" color="onImage">
          {title}
        </Text>
        <Text variant="bodySmall" color="onImage">
          {description}
        </Text>
        <View style={styles.details}>
          <Detail icon="time-outline" text={duration} />
          <Detail icon="wallet-outline" text={price} />
        </View>
      </View>
    </Pressable>
  );
}
