import { useLocalSearchParams } from 'expo-router';

import { ExperienceDetailScreen } from '@/features/experiences';
import { firstParam } from '@/shared/utils';

export default function ExperienceRoute() {
  const { experienceId } = useLocalSearchParams<{ experienceId: string }>();
  return <ExperienceDetailScreen experienceId={firstParam(experienceId)} />;
}
