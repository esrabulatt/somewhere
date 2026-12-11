import { Text } from 'react-native';

import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { AppProviders, RootErrorBoundary, useAppBootstrap } from '@/lib/bootstrap';
import { i18next, initI18n } from '@/lib/i18n';
import { useSettingsStore } from '@/store';
import { useAppTheme } from '@/theme';

import type * as ExpoFont from 'expo-font';

jest.mock('expo-font', () => ({
  ...jest.requireActual<typeof ExpoFont>('expo-font'),
  useFonts: jest.fn(),
}));
jest.mock('expo-splash-screen', () => ({
  hideAsync: jest.fn(() => Promise.resolve()),
  preventAutoHideAsync: jest.fn(() => Promise.resolve()),
}));

const mockedUseFonts = jest.mocked(useFonts);
const mockedHideAsync = jest.mocked(SplashScreen.hideAsync);

afterEach(async () => {
  useSettingsStore.setState({ language: null, themePreference: 'system' });
  await initI18n('tr');
});

describe('useAppBootstrap', () => {
  it('becomes ready once fonts, settings and translations are loaded, then hides the splash', async () => {
    mockedUseFonts.mockReturnValue([true, null]);
    useSettingsStore.setState({ language: 'en' });
    const { result } = await renderHook(() => useAppBootstrap());
    await waitFor(() => expect(result.current).toBe(true));
    expect(i18next.language).toBe('en');
    expect(mockedHideAsync).toHaveBeenCalled();
  });

  it('does not block on a font error', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    mockedUseFonts.mockReturnValue([false, new Error('font failed')]);
    const { result } = await renderHook(() => useAppBootstrap());
    await waitFor(() => expect(result.current).toBe(true));
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('stays on the splash screen while fonts are loading', async () => {
    mockedUseFonts.mockReturnValue([false, null]);
    const { result } = await renderHook(() => useAppBootstrap());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current).toBe(false);
  });
});

function SchemeProbe() {
  return <Text>{useAppTheme().scheme}</Text>;
}

describe('AppProviders', () => {
  it('applies the theme preference from settings', async () => {
    useSettingsStore.setState({ themePreference: 'dark' });
    await render(
      <AppProviders>
        <SchemeProbe />
      </AppProviders>,
    );
    expect(screen.getByText('dark')).toBeOnTheScreen();
  });
});

describe('RootErrorBoundary', () => {
  it('shows a friendly message and retries', async () => {
    const retry = jest.fn(() => Promise.resolve());
    await render(<RootErrorBoundary error={new Error('boom')} retry={retry} />);
    expect(screen.getByText('Beklenmedik bir hata oluştu')).toBeOnTheScreen();
    expect(screen.queryByText('boom')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Tekrar dene' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
