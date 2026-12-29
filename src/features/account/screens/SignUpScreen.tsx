import { useRef } from 'react';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button } from '@/shared/ui';

import { AccountField } from '../components/AccountField';
import { AccountLayout } from '../components/AccountLayout';
import { FormError } from '../components/FormError';
import { useSignUp } from '../hooks/useAccountActions';
import { useAppLanguage } from '../hooks/useAppLanguage';
import { useField, validateAll } from '../hooks/useField';
import { checkEmail, checkName, checkNewPassword } from '../services/fieldRules';

import type { TextInputInstance } from 'react-native';

/** Becoming a member. Signing up also signs in, and the navigator returns to the profile. */
export function SignUpScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useAppLanguage();
  const name = useField(checkName);
  const email = useField(checkEmail);
  const password = useField(checkNewPassword);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const signUp = useSignUp();

  const submit = () => {
    if (!signUp.isPending && validateAll([name, email, password])) {
      signUp.mutate({
        name: name.value,
        email: email.value,
        password: password.value,
        language,
      });
    }
  };

  return (
    <AccountLayout
      eyebrow={t('account.eyebrow')}
      title={t('account.signUp.title')}
      subtitle={t('account.signUp.subtitle')}
    >
      <AccountField
        kind="name"
        field={name}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        testID="sign-up-name"
      />
      <AccountField
        ref={emailRef}
        kind="email"
        field={email}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        testID="sign-up-email"
      />
      <AccountField
        ref={passwordRef}
        kind="newPassword"
        field={password}
        returnKeyType="done"
        onSubmitEditing={submit}
        testID="sign-up-password"
      />
      <FormError error={signUp.error} />
      <Button
        label={t('account.signUp.submit')}
        onPress={submit}
        isLoading={signUp.isPending}
        isFullWidth
        testID="sign-up-submit"
      />
      <Button
        variant="ghost"
        label={t('account.signUp.toSignIn')}
        onPress={() => router.replace(ROUTES.signIn)}
        testID="sign-up-to-sign-in"
      />
    </AccountLayout>
  );
}
