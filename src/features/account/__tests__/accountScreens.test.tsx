import { Alert } from 'react-native';

import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';

import { useAccountStore, useFavoritesStore, useSettingsStore } from '@/store';
import { createFakeAuthServer, renderApp } from '@/test';

import { authClient } from '../services';

import type * as Constants from '@/shared/constants';
import type { AlertButton } from 'react-native';

jest.mock('@/shared/constants', () => ({
  ...jest.requireActual<typeof Constants>('@/shared/constants'),
  API_URL: 'https://api.example.com',
}));

const PASSWORD = 'gizli-123';
const realFetch = globalThis.fetch;
let server = createFakeAuthServer();

beforeEach(() => {
  server = createFakeAuthServer();
  Object.assign(globalThis, { fetch: server.fetch });
  useSettingsStore.setState({ hasSeenOnboarding: true });
  useAccountStore.setState({ account: null });
});

afterEach(() => {
  Object.assign(globalThis, { fetch: realFetch });
  jest.restoreAllMocks();
});

async function fill(testID: string, text: string) {
  await fireEvent.changeText(await screen.findByTestId(testID), text);
}

async function signUp(email: string) {
  await fill('sign-up-name', 'Deniz Gezgin');
  await fill('sign-up-email', email);
  await fill('sign-up-password', PASSWORD);
  await fireEvent.press(screen.getByTestId('sign-up-submit'));
}

describe('sign up', () => {
  it('shows every problem at once and clears one as it is fixed', async () => {
    await renderApp('/sign-up');
    await fireEvent.press(await screen.findByTestId('sign-up-submit'));
    expect(screen.getByText('Adını yaz')).toBeOnTheScreen();
    expect(screen.getByText('E-posta adresini yaz')).toBeOnTheScreen();
    expect(screen.getByText('Şifreni yaz')).toBeOnTheScreen();

    await fill('sign-up-name', 'Deniz');
    expect(screen.queryByText('Adını yaz')).toBeNull();

    await fill('sign-up-email', 'gezgin@');
    await fill('sign-up-password', 'kisa');
    await fireEvent.press(screen.getByTestId('sign-up-submit'));
    expect(screen.getByText(/Geçerli bir e-posta adresi yaz/)).toBeOnTheScreen();
    expect(screen.getByText('Şifre en az 8 karakter olmalı')).toBeOnTheScreen();
    expect(useAccountStore.getState().account).toBeNull();
  });

  it('returns to the profile as a member, then signs out', async () => {
    await renderApp('/profile');
    await fireEvent.press(await screen.findByTestId('account-sign-up'));
    expect(screen).toHavePathname('/sign-up');
    await signUp('uye@example.com');
    await waitFor(() => expect(screen).toHavePathname('/profile'));
    expect(await screen.findByText('uye@example.com')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('account-sign-out'));
    expect(await screen.findByTestId('account-guest')).toBeOnTheScreen();
  });

  it('says when the address is taken', async () => {
    server.addMember('Bir', 'dolu@example.com', PASSWORD);
    await renderApp('/sign-up');
    await signUp('dolu@example.com');
    expect(await screen.findByText(/Bu e-postayla bir hesap var/)).toBeOnTheScreen();
  });
});

describe('sign in', () => {
  it('refuses a wrong password and lets the right one in', async () => {
    server.addMember('Bir', 'giris@example.com', PASSWORD);
    await renderApp('/sign-in');
    await fill('sign-in-email', 'giris@example.com');
    await fill('sign-in-password', 'yanlis-sifre');
    await fireEvent.press(screen.getByTestId('sign-in-submit'));
    expect(await screen.findByText('E-posta ya da şifre hatalı.')).toBeOnTheScreen();

    await fill('sign-in-password', PASSWORD);
    await fireEvent.press(screen.getByTestId('sign-in-submit'));
    await waitFor(() => expect(useAccountStore.getState().account?.name).toBe('Bir'));
    expect(screen).toHavePathname('/');
  });

  it('asks to try again when the server cannot be reached', async () => {
    server.setOnline(false);
    await renderApp('/sign-in');
    await fill('sign-in-email', 'giris@example.com');
    await fill('sign-in-password', PASSWORD);
    await fireEvent.press(screen.getByTestId('sign-in-submit'));
    expect(await screen.findByText(/Şu an bağlanamadık/)).toBeOnTheScreen();
  });

  it('shows and hides the password', async () => {
    await renderApp('/sign-in');
    expect(await screen.findByTestId('sign-in-password')).toHaveProp('secureTextEntry', true);
    await fireEvent.press(screen.getByRole('button', { name: 'Şifreyi göster' }));
    expect(screen.getByTestId('sign-in-password')).toHaveProp('secureTextEntry', false);
    expect(screen.getByRole('button', { name: 'Şifreyi gizle' })).toBeOnTheScreen();
  });

  it('sends a reset link without telling whether the address is known', async () => {
    await renderApp('/sign-in');
    await fireEvent.press(await screen.findByTestId('sign-in-forgot'));
    expect(screen).toHavePathname('/forgot-password');
    await fill('forgot-email', 'bilinmeyen@example.com');
    await fireEvent.press(screen.getByTestId('forgot-submit'));
    expect(await screen.findByText(/Bu adresle bir hesap varsa/)).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Girişe dön' }));
    expect(screen).toHavePathname('/sign-in');
  });
});

describe('member', () => {
  it('deletes the account only after asking, and keeps the saved places', async () => {
    const input = { email: 'silinecek@example.com', password: PASSWORD };
    server.addMember('Bir', input.email, PASSWORD);
    await authClient.signIn(input);
    const { account } = useAccountStore.getState();
    expect(account?.name).toBe('Bir');
    useFavoritesStore.setState({ ids: { city: ['kas'], route: [], experience: [] } });
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    await renderApp('/profile');
    await fireEvent.press(await screen.findByTestId('account-delete'));
    expect(useAccountStore.getState().account).toEqual(account);

    const buttons: AlertButton[] = alert.mock.calls[0]?.[2] ?? [];
    await act(() => {
      buttons[1]?.onPress?.();
    });
    expect(await screen.findByTestId('account-guest')).toBeOnTheScreen();
    expect(useFavoritesStore.getState().ids.city).toEqual(['kas']);
  });

  it('has no use for the sign-up screen', async () => {
    useAccountStore.setState({ account: { id: '1', name: 'Bir', email: 'bir@example.com' } });
    await renderApp('/sign-up');
    expect(screen).toHavePathname('/');
  });
});
