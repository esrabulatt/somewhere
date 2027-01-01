import { Linking, Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { LINKS } from '@/shared/constants';
import { Card, Section, Text } from '@/shared/ui';
import { formatDate, logger, toIsoDate } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { useCityWeather } from './useCityWeather';

import { makeStyles } from './CityWeather.styles';

import type { Sky } from './weather.service';
import type { IconName } from '@/shared/types';

const SKY_ICONS: Record<Sky, IconName> = {
  clear: 'sunny',
  'partly-cloudy': 'partly-sunny',
  cloudy: 'cloudy',
  fog: 'reorder-three',
  rain: 'rainy',
  snow: 'snow',
  thunder: 'thunderstorm',
};

/** The next few days in the city. Shows nothing while there is no forecast to show. */
export function CityWeather({ cityId }: { cityId: string }) {
  const { t, i18n } = useTranslation();
  const { colors, sizes, motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { data: days = [] } = useCityWeather(cityId);
  if (days.length === 0) {
    return null;
  }
  const today = toIsoDate(new Date());
  return (
    <Animated.View entering={FadeInDown.duration(motion.durationBase)} testID="city-weather">
      <Section title={t('weather.title')}>
        <Card>
          <View style={styles.row}>
            {days.map(({ date, min, max, sky }) => {
              const day =
                date === today
                  ? t('weather.today')
                  : formatDate(date, i18n.language, { weekday: 'short' });
              return (
                <View
                  key={date}
                  accessible
                  accessibilityLabel={t('weather.day', {
                    day,
                    sky: t(`weather.sky.${sky}`),
                    min,
                    max,
                  })}
                  style={styles.day}
                >
                  <Text variant="caption" color="secondary">
                    {day}
                  </Text>
                  <Ionicons name={SKY_ICONS[sky]} size={sizes.iconLg} color={colors.accent} />
                  <Text variant="label">{`${max}°`}</Text>
                  <Text variant="caption" color="muted">{`${min}°`}</Text>
                </View>
              );
            })}
          </View>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={t('weather.credit')}
            onPress={() => {
              Linking.openURL(LINKS.weather).catch((error: unknown) =>
                logger.warn('Could not open the page', error),
              );
            }}
            style={styles.credit}
          >
            <Text variant="caption" color="muted">
              {t('weather.credit')}
            </Text>
          </Pressable>
        </Card>
      </Section>
    </Animated.View>
  );
}
