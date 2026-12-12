import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useContentTranslation } from '@/lib';
import { DetailLayout, IconButton, Text } from '@/shared/ui';
import { haptics } from '@/shared/utils';
import { useFavoriteToggle } from '@/store';
import { useThemedStyles } from '@/theme';

import { CityFacts } from '../components/CityFacts';
import { CityHighlights } from '../components/CityHighlights';
import { CityMap } from '../components/CityMap';
import { CityMatch } from '../components/CityMatch';
import { CityRoutes } from '../components/CityRoutes';
import { CityVibeFit } from '../components/CityVibeFit';
import { useCity } from '../hooks/useCity';

import { makeStyles } from './CityDetailScreen.styles';

import type { City } from '@/data';
import type { CoverImage } from '@/shared/ui';

function toCover(city: City): CoverImage {
  return city.blurhash === undefined
    ? { uri: city.coverImageUrl }
    : { uri: city.coverImageUrl, blurhash: city.blurhash };
}

function SaveCityButton({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const [isSaved, toggle] = useFavoriteToggle('city', cityId);
  return (
    <IconButton
      icon={isSaved ? 'heart' : 'heart-outline'}
      accessibilityLabel={isSaved ? t('city.unsave') : t('city.save')}
      isSelected={isSaved}
      onPress={() => {
        toggle();
        haptics.light();
      }}
      testID="city-save"
    />
  );
}

function CityDetailContent({ city }: { city: City }) {
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <>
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
      <CityVibeFit city={city} />
      <CityFacts city={city} />
      <CityHighlights city={city} />
      <CityMap city={city} />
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
      getCover={toCover}
    >
      {(city) => <CityDetailContent city={city} />}
    </DetailLayout>
  );
}
