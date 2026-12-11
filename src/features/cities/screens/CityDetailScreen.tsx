import { View } from 'react-native';

import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useContentTranslation } from '@/lib';
import { DetailLayout, IconButton, Text } from '@/shared/ui';
import { useFavoriteToggle } from '@/store';
import { useAppTheme, useThemedStyles } from '@/theme';

import { CityFacts } from '../components/CityFacts';
import { CityHighlights } from '../components/CityHighlights';
import { CityMatch } from '../components/CityMatch';
import { CityRoutes } from '../components/CityRoutes';
import { useCity } from '../hooks/useCity';

import { makeStyles } from './CityDetailScreen.styles';

import type { City } from '@/data';

function SaveCityButton({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const [isSaved, toggle] = useFavoriteToggle('city', cityId);
  return (
    <IconButton
      icon={isSaved ? 'heart' : 'heart-outline'}
      accessibilityLabel={isSaved ? t('city.unsave') : t('city.save')}
      isSelected={isSaved}
      onPress={toggle}
      testID="city-save"
    />
  );
}

function CityDetailContent({ city }: { city: City }) {
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <>
      <Image
        source={city.coverImageUrl}
        placeholder={city.blurhash === undefined ? null : { blurhash: city.blurhash }}
        contentFit="cover"
        transition={theme.motion.durationBase}
        style={styles.cover}
        accessible={false}
      />
      <View style={styles.intro}>
        <Text variant="display" accessibilityRole="header">
          {city.name}
        </Text>
        <Text variant="label" color="secondary">
          {`${city.region}, ${tc(countryContentKey(city.countryCode))}`}
        </Text>
        <Text variant="body">{tc(city.summaryKey)}</Text>
      </View>
      <CityMatch cityId={city.id} />
      <CityFacts city={city} />
      <CityHighlights city={city} />
      <CityRoutes cityId={city.id} />
    </>
  );
}

export function CityDetailScreen({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const router = useRouter();
  const query = useCity(cityId);
  return (
    <DetailLayout
      query={query}
      onBackPress={router.back}
      notFoundTitle={t('city.notFound.title')}
      notFoundMessage={t('city.notFound.message')}
      renderActions={(city) => <SaveCityButton cityId={city.id} />}
    >
      {(city) => <CityDetailContent city={city} />}
    </DetailLayout>
  );
}
