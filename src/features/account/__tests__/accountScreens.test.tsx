import { Alert } from 'react-native';

import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';

import { useAccountStore, useFavoritesStore, useSettingsStore } from '@/store';
import { renderApp } from '@/test';

import { authClient } from '../services';

import type { AlertButton } from 'react-native';

const PASSWORD = 'deneme-123';

beforeEach(() => {
  useSettingsStore.setState({ hasSeenOnboarding: true });
  useAccountStore.setState({ account: null });
});

afterEach(() => jest.restoreAllMocks());

async function fill(testID: string, text: string) {
  await fireEvent.changeText(await screen.findByTestId(testID), text);
}

/** Each test signs up its own member, since the trial client outlives a test. */
async function signUp(email: string) {
  await fill('sign-up-name', 'Deneme Gezgin');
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

    await fill('sign-up-name', 'Deneme');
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
    expect(await screen.findByText(/Lütfen gerçek şifreni yazma/)).toBeOnTheScreen();
    await signUp('uye@example.com');
    await waitFor(() => expect(screen).toHavePathname('/profile'));
    expect(await screen.findByText('uye@example.com')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('account-sign-out'));
    expect(await screen.findByTestId('account-guest')).toBeOnTheScreen();
  });

  it('says when the address is taken', async () => {
    await authClient.signUp({ name: 'Bir', email: 'dolu@example.com', password: PASSWORD });
    await renderApp('/sign-up');
    await signUp('dolu@example.com');
    expect(await screen.findByText(/Bu e-postayla bir hesap var/)).toBeOnTheScreen();
  });
});

describe('sign in', () => {
  it('refuses a wrong password and lets the right one in', async () => {
    await authClient.signUp({ name: 'Bir', email: 'giris@example.com', password: PASSWORD });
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
    jest.spyOn(authClient, 'signIn').mockRejectedValue(new Error('offline'));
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
    const account = await authClient.signUp({
      name: 'Bir',
      email: 'silinecek@example.com',
      password: PASSWORD,
    });
    useFavoritesStore.setState({ ids: { city: ['kas'], route: [], experience: [] } });
    useAccountStore.setState({ account });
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
