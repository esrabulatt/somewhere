import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

import { AuthError } from '../services';

/** Why the server refused the form, or that it could not be reached. */
export function FormError({ error }: { error: Error | null }) {
  const { t } = useTranslation();
  if (error === null) {
    return null;
  }
  return (
    <Text variant="bodySmall" color="error" accessibilityLiveRegion="polite" testID="account-error">
      {t(`account.errors.${error instanceof AuthError ? error.code : 'unknown'}`)}
    </Text>
  );
}
