import { View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { ImageScrim } from '../ImageScrim';
import { Text } from '../Text';

import { makeStyles } from './CoverCaption.styles';

export type CoverCaptionProps = {
  title: string;
  /** Small spaced line above the title, e.g. the region. */
  eyebrow?: string;
  /** `hero` for short names in spaced capitals, `h1` for a longer sentence. */
  titleVariant?: 'hero' | 'h1';
};

/**
 * Editorial caption laid over a photo: a scrim that keeps it readable, then the eyebrow
 * and title along the bottom edge. Place it inside the photo's container.
 */
export function CoverCaption({ title, eyebrow, titleVariant = 'hero' }: CoverCaptionProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <>
      <ImageScrim />
      <View style={styles.root}>
        {eyebrow === undefined ? null : (
          <Text variant="eyebrow" color="onImage">
            {eyebrow}
          </Text>
        )}
        <Text variant={titleVariant} color="onImage">
          {title}
        </Text>
      </View>
    </>
  );
}
