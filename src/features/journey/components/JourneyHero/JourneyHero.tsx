import { Pressable, View } from 'react-native';

import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import { CoverCaption, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './JourneyHero.styles';

import type { City } from '@/data';
import type { TripPlan } from '@/features/planner';

type JourneyHeroProps = {
  city: City;
  plan: TripPlan;
  onPress: () => void;
};

/** The journey's city on its photo, with who is going and how; opens the city's page. */
export function JourneyHero({ city, plan, onPress }: JourneyHeroProps) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { options } = plan;
  const setup = t('journey.setup', {
    people: options.travelers,
    stay: t(`planner.stay.${options.stay}`),
    transport: t(`planner.transport.${options.transport}`),
  });
  return (
    <View style={styles.root}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={city.name}
        accessibilityHint={t('common.a11y.openDetailHint')}
        onPress={onPress}
        style={({ pressed }) => [styles.banner, pressed && styles.pressed]}
        testID="journey-hero"
      >
        <Image
          source={city.coverImageUrl}
          placeholder={city.blurhash === undefined ? null : { blurhash: city.blurhash }}
          contentFit="cover"
          transition={theme.motion.durationBase}
          style={styles.image}
          accessible={false}
        />
        <CoverCaption eyebrow={t('journey.title')} title={city.name} titleVariant="h1" />
      </Pressable>
      <Text variant="label" color="secondary">
        {setup}
      </Text>
    </View>
  );
}
