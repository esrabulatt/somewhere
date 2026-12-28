import { useTranslation } from 'react-i18next';

import { TextField } from '@/shared/ui';

import { MAX_NAME_LENGTH, MIN_PASSWORD_LENGTH } from '../services/fieldRules';

import type { Field } from '../hooks/useField';
import type { TextFieldProps } from '@/shared/ui';

/** What each field asks of the keyboard and the password manager. */
const KINDS = {
  name: {
    autoComplete: 'name',
    textContentType: 'name',
    autoCapitalize: 'words',
    maxLength: MAX_NAME_LENGTH,
  },
  email: {
    autoComplete: 'email',
    textContentType: 'emailAddress',
    autoCapitalize: 'none',
    autoCorrect: false,
    keyboardType: 'email-address',
    inputMode: 'email',
  },
  password: {
    autoComplete: 'current-password',
    textContentType: 'password',
    autoCapitalize: 'none',
    autoCorrect: false,
    isPassword: true,
  },
  newPassword: {
    autoComplete: 'new-password',
    textContentType: 'newPassword',
    autoCapitalize: 'none',
    autoCorrect: false,
    isPassword: true,
  },
} as const satisfies Record<string, Partial<TextFieldProps>>;

export type AccountFieldProps = Pick<
  TextFieldProps,
  'ref' | 'returnKeyType' | 'onSubmitEditing' | 'submitBehavior' | 'testID'
> & {
  kind: keyof typeof KINDS;
  field: Field;
};

/** A membership form field, with its label, hint and problems in the user's language. */
export function AccountField({ kind, field, ...rest }: AccountFieldProps) {
  const { t } = useTranslation();
  const count = MIN_PASSWORD_LENGTH;
  return (
    <TextField
      {...KINDS[kind]}
      {...rest}
      label={t(`account.fields.${kind}`)}
      hint={kind === 'newPassword' ? t('account.fields.passwordHint', { count }) : undefined}
      error={
        field.error === undefined ? undefined : t(`account.fieldErrors.${field.error}`, { count })
      }
      value={field.value}
      onChangeText={field.onChangeText}
    />
  );
}
