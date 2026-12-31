import { Linking } from 'react-native';

import { fireEvent, screen } from '@testing-library/react-native';

import { LINKS } from '@/shared/constants';
import { renderWithProviders } from '@/test';

import { AboutLinks } from '../components/AboutLinks';

test.each([
  ['profile-photo-credits', LINKS.photoCredits],
  ['profile-privacy', LINKS.privacy],
])('%s opens its page', async (testID, url) => {
  const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  await renderWithProviders(<AboutLinks />);
  await fireEvent.press(screen.getByTestId(testID));
  expect(openURL).toHaveBeenCalledWith(url);
});
