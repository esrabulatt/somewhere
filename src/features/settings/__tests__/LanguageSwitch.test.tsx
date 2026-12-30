import { fireEvent, screen } from '@testing-library/react-native';

import { LanguageSwitch } from '@/features/settings';
import { useSettingsStore } from '@/store';
import { renderWithProviders } from '@/test';

afterEach(() => useSettingsStore.setState({ language: null }));

describe('LanguageSwitch', () => {
  it('marks the language on screen and switches to the other', async () => {
    await renderWithProviders(<LanguageSwitch />);
    expect(screen.getByRole('button', { name: 'Türkçe' })).toBeSelected();
    expect(screen.getByRole('button', { name: 'English' })).not.toBeSelected();

    await fireEvent.press(screen.getByRole('button', { name: 'English' }));
    expect(useSettingsStore.getState().language).toBe('en');
  });
});
