import { act, renderHook, waitFor } from '@testing-library/react-native';
import { Image } from 'expo-image';

import { repository } from '@/data';
import { useOfflineJourney } from '@/features/journey';
import { useJourneyStore } from '@/store';

it('downloads the photos of the city once it becomes the journey', async () => {
  const prefetch = jest.spyOn(Image, 'prefetch').mockResolvedValue(true);
  const routes = jest.spyOn(repository, 'getRoutesByCity');
  useJourneyStore.setState({ activeCityId: null, drafts: {} });
  await renderHook(() => useOfflineJourney());
  expect(routes).not.toHaveBeenCalled();

  await act(() => useJourneyStore.getState().startJourney('kas'));
  const city = await repository.getCityById('kas');
  const [experience] = await repository.getExperiencesByCity('kas');
  await waitFor(() => expect(prefetch).toHaveBeenCalledWith(city?.coverImageUrl, 'disk'));
  expect(prefetch).toHaveBeenCalledWith(experience?.imageUrl, 'disk');
  expect(routes).toHaveBeenCalledWith('kas');
});
