import { View } from 'react-native';

import { Image } from 'expo-image';

import { ImageScrim, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityFacts.styles';

type FactPhotoProps = {
  imageUrl: string;
  title: string;
  caption?: string;
  /** Says the title in the largest type. */
  isLarge?: boolean;
  /** Two to a row instead of three. */
  isHalf?: boolean;
};

/** One answer written on a photo of what it means. */
export function FactPhoto({
  imageUrl,
  title,
  caption,
  isLarge = false,
  isHalf = false,
}: FactPhotoProps) {
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={[styles.tile, isHalf && styles.tileHalf]}>
      <Image
        source={{ uri: imageUrl }}
        contentFit="cover"
        transition={motion.durationBase}
        style={styles.photo}
        accessible={false}
      />
      <ImageScrim variant="bottom" />
      <Text variant={isLarge ? 'display' : 'h3'} color="onImage" maxFontSizeMultiplier={1.2}>
        {title}
      </Text>
      {caption !== undefined && (
        <Text variant="caption" color="onImage" maxFontSizeMultiplier={1.2}>
          {caption}
        </Text>
      )}
    </View>
  );
}
