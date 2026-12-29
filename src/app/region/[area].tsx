import { useLocalSearchParams } from 'expo-router';

import { RegionScreen } from '@/features/globe';
import { firstParam } from '@/shared/utils';

export default function RegionRoute() {
  const { area } = useLocalSearchParams<{ area: string }>();
  return <RegionScreen area={firstParam(area)} />;
}
