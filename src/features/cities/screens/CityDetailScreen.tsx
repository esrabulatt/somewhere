import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { PlanActionBar, TripPlanTabs, useTripPlan } from '@/features/planner';
import { CityWeather } from '@/features/weather';
import { useContentTranslation } from '@/lib';
import { useGoBack } from '@/shared/hooks';
import { DetailLayout, FavoriteButton, Text } from '@/shared/ui';
import { useFavoriteToggle } from '@/store';

import { CityDishes } from '../components/CityDishes';
import { CityFacts } from '../components/CityFacts';
import { CityHighlights } from '../components/CityHighlights';
import { CityMap } from '../components/CityMap';
import { CityMatch } from '../components/CityMatch';
import { CityRestaurants } from '../components/CityRestaurants';
import { CityRoutes } from '../components/CityRoutes';
import { CityStays } from '../components/CityStays';
import { CityVibeFit } from '../components/CityVibeFit';
import { useCity } from '../hooks/useCity';

import type { City } from '@/data';
import type { CoverImage } from '@/shared/ui';

function toCover(city: City): CoverImage {
  return city.blurhash === undefined
    ? { uri: city.coverImageUrl }
    : { uri: city.coverImageUrl, blurhash: city.blurhash };
}

function SaveCityButton({ cityId }: { cityId: string }) {
  const [isSaved, toggle] = useFavoriteToggle('city', cityId);
  return <FavoriteButton isSaved={isSaved} onToggle={toggle} testID="city-save" />;
}

function CityPlanBar({ city }: { city: City }) {
  const plan = useTripPlan(city);
  return <PlanActionBar city={city} plan={plan} />;
}

function CityDetailContent({ city }: { city: City }) {
  const tc = useContentTranslation();
  const plan = useTripPlan(city);
  return (
    <>
      <Text variant="body">{tc(city.summaryKey)}</Text>
      <CityMatch cityId={city.id} />
      <CityVibeFit city={city} />
      <CityFacts city={city} />
      <CityWeather cityId={city.id} />
      <TripPlanTabs cityId={city.id} plan={plan} />
      <CityHighlights city={city} />
      <CityStays city={city} />
      <CityDishes city={city} />
      <CityRestaurants city={city} />
      <CityMap city={city} />
      <CityRoutes cityId={city.id} />
    </>
  );
}

export function CityDetailScreen({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const goBack = useGoBack();
  const query = useCity(cityId);
  return (
    <DetailLayout
      query={query}
      onBackPress={goBack}
      notFoundTitle={t('city.notFound.title')}
      notFoundMessage={t('city.notFound.message')}
      renderActions={(city) => <SaveCityButton cityId={city.id} />}
      renderFooter={(city) => <CityPlanBar city={city} />}
      getCover={toCover}
      getCoverCaption={(city) => ({
        title: city.name,
        eyebrow: `${city.region}, ${tc(countryContentKey(city.countryCode))}`,
      })}
    >
      {(city) => <CityDetailContent city={city} />}
    </DetailLayout>
  );
}
