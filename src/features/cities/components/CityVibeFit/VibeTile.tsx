import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import { useContentTranslation } from '@/lib';
import { ImageScrim, Text } from '@/shared/ui';
import { isIconName } from '@/shared/utils';
import { getVibeColor, onVibeGlow, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityVibeFit.styles';

import type { VibePicture } from './pickVibes';
import type { Vibe } from '@/data';

type VibeTileProps = {
  vibe: Vibe;
  score: number;
  /** Fills the tile. */
  picture: VibePicture;
  /** One of the vibes the user is looking for. */
  isPicked: boolean;
  /** The city's strongest vibe, told in a larger tile. */
  isBest?: boolean;
};

/** One vibe through a photo of the city itself, with how well the city scores on it. */
export function VibeTile({ vibe, score, picture, isPicked, isBest = false }: VibeTileProps) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const { sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { glow, tint } = getVibeColor(vibe.colorToken);
  const { imageUrl, blurhash, experience } = picture;
  const name = tc(vibe.titleKey);
  const label = t('city.vibeFitA11y', { vibe: name, score });
  return (
    <View
      accessible
      accessibilityLabel={isPicked ? `${label}, ${t('city.yourPick')}` : label}
      style={[styles.tile, isBest && styles.tileBest]}
      testID={`city-vibe-${vibe.id}`}
    >
      <Image
        source={{ uri: imageUrl }}
        {...(blurhash !== undefined && { placeholder: { blurhash } })}
        contentFit="cover"
        transition={motion.durationBase}
        style={styles.photo}
        accessible={false}
      />
      <View style={[styles.wash, { backgroundColor: tint }]} />
      <ImageScrim variant="bottom" />
      <View style={styles.top}>
        <View style={[styles.icon, { backgroundColor: glow }]}>
          <Ionicons
            name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
            size={isBest ? sizes.iconMd : sizes.iconSm}
            color={onVibeGlow}
          />
        </View>
        {isPicked && (
          <View style={styles.pick}>
            <Ionicons name="checkmark" size={sizes.iconSm} color={onVibeGlow} />
            {isBest && (
              <Text variant="caption" style={styles.pickText}>
                {t('city.yourPick')}
              </Text>
            )}
          </View>
        )}
      </View>
      <View style={styles.text}>
        {isBest && (
          <Text variant="caption" color="onImage">
            {t('city.bestVibe')}
          </Text>
        )}
        <Text
          variant={isBest ? 'display' : 'h3'}
          color="onImage"
          maxFontSizeMultiplier={1.2}
          style={isBest && styles.scoreBest}
        >
          {t('city.vibeScore', { score })}
        </Text>
        <Text
          variant={isBest ? 'h3' : 'caption'}
          color="onImage"
          numberOfLines={2}
          maxFontSizeMultiplier={1.2}
        >
          {name}
        </Text>
        {isBest && experience !== undefined && (
          <Text variant="bodySmall" color="onImage" numberOfLines={2}>
            {tc(experience.titleKey)}
          </Text>
        )}
        <View style={styles.track}>
          <View style={[styles.fill, { backgroundColor: glow, width: `${score}%` }]} />
        </View>
      </View>
    </View>
  );
}
