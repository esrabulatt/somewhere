import { useLocalSearchParams } from 'expo-router';

import { CityDetailScreen } from '@/features/cities';
import { firstParam } from '@/shared/utils';

export default function CityRoute() {
  const { cityId } = useLocalSearchParams<{ cityId: string }>();
  return <CityDetailScreen cityId={firstParam(cityId)} />;
}
