import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { Button, Text } from '@/shared/ui';

import { AccountField } from '../components/AccountField';
import { AccountLayout } from '../components/AccountLayout';
import { FormError } from '../components/FormError';
import { usePasswordReset } from '../hooks/useAccountActions';
import { useAppLanguage } from '../hooks/useAppLanguage';
import { useField, validateAll } from '../hooks/useField';
import { checkEmail } from '../services/fieldRules';

/** Asks for a reset link. The answer never tells whether the address has an account. */
export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const goBack = useGoBack(ROUTES.signIn);
  const language = useAppLanguage();
  const email = useField(checkEmail);
  const reset = usePasswordReset();

  const submit = () => {
    if (!reset.isPending && validateAll([email])) {
      reset.mutate({ email: email.value, language });
    }
  };

  return (
    <AccountLayout
      eyebrow={t('account.eyebrow')}
      title={t('account.forgot.title')}
      subtitle={t('account.forgot.subtitle')}
    >
      {reset.isSuccess ? (
        <>
          <Text variant="body" accessibilityLiveRegion="polite" testID="forgot-done">
            {t('account.forgot.done')}
          </Text>
          <Button label={t('account.forgot.back')} onPress={goBack} isFullWidth />
        </>
      ) : (
        <>
          <AccountField
            kind="email"
            field={email}
            returnKeyType="done"
            onSubmitEditing={submit}
            testID="forgot-email"
          />
          <FormError error={reset.error} />
          <Button
            label={t('account.forgot.submit')}
            onPress={submit}
            isLoading={reset.isPending}
            isFullWidth
            testID="forgot-submit"
          />
        </>
      )}
    </AccountLayout>
  );
}
