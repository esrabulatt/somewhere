import { useLocalSearchParams } from 'expo-router';

import { RegionScreen } from '@/features/globe';
import { firstParam } from '@/shared/utils';

export default function RegionRoute() {
  const { area, budget } = useLocalSearchParams<{ area: string; budget?: string }>();
  return <RegionScreen area={firstParam(area)} budget={firstParam(budget)} />;
}
