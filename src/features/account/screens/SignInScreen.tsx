import { useRef } from 'react';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button } from '@/shared/ui';

import { AccountField } from '../components/AccountField';
import { AccountLayout } from '../components/AccountLayout';
import { FormError } from '../components/FormError';
import { useSignIn } from '../hooks/useAccountActions';
import { useField, validateAll } from '../hooks/useField';
import { checkEmail, checkPassword } from '../services/fieldRules';

import type { TextInputInstance } from 'react-native';

/** For members. Once signed in, the navigator returns to the profile. */
export function SignInScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const email = useField(checkEmail);
  const password = useField(checkPassword);
  const passwordRef = useRef<TextInputInstance>(null);
  const signIn = useSignIn();

  const submit = () => {
    if (!signIn.isPending && validateAll([email, password])) {
      signIn.mutate({ email: email.value, password: password.value });
    }
  };

  return (
    <AccountLayout
      eyebrow={t('account.eyebrow')}
      title={t('account.signIn.title')}
      subtitle={t('account.signIn.subtitle')}
    >
      <AccountField
        kind="email"
        field={email}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        testID="sign-in-email"
      />
      <AccountField
        ref={passwordRef}
        kind="password"
        field={password}
        returnKeyType="done"
        onSubmitEditing={submit}
        testID="sign-in-password"
      />
      <FormError error={signIn.error} />
      <Button
        label={t('account.signIn.submit')}
        onPress={submit}
        isLoading={signIn.isPending}
        isFullWidth
        testID="sign-in-submit"
      />
      <Button
        variant="ghost"
        label={t('account.signIn.forgot')}
        onPress={() => router.push(ROUTES.forgotPassword)}
        testID="sign-in-forgot"
      />
      <Button
        variant="ghost"
        label={t('account.signIn.toSignUp')}
        onPress={() => router.replace(ROUTES.signUp)}
        testID="sign-in-to-sign-up"
      />
    </AccountLayout>
  );
}
