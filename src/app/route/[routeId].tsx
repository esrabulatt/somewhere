import { useLocalSearchParams } from 'expo-router';

import { RouteDetailScreen } from '@/features/routes';
import { firstParam } from '@/shared/utils';

export default function RouteRoute() {
  const { routeId } = useLocalSearchParams<{ routeId: string }>();
  return <RouteDetailScreen routeId={firstParam(routeId)} />;
}
