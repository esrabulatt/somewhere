import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button, Card, Text } from '@/shared/ui';
import { confirmDestructive } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { FormError } from './FormError';
import { TrialNotice } from './TrialNotice';
import { useDeleteAccount, useSignOut } from '../hooks/useAccountActions';

import { makeStyles } from './AccountCard.styles';

import type { Account } from '@/store';

/** Who is signed in, with ways to sign out and to delete the account. */
export function MemberCard({ account }: { account: Account }) {
  const { t, i18n } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const signOut = useSignOut();
  const deleteAccount = useDeleteAccount();
  const isBusy = signOut.isPending || deleteAccount.isPending;
  const [initial = ''] = account.name;

  const confirmDelete = () =>
    confirmDestructive({
      title: t('account.delete.title'),
      message: t('account.delete.message'),
      confirmLabel: t('account.delete.confirm'),
      cancelLabel: t('common.actions.cancel'),
      onConfirm: () => deleteAccount.mutate(account.id),
    });

  return (
    <Card style={styles.card} testID="account-member">
      <View style={styles.member}>
        <View style={styles.initial} accessibilityElementsHidden importantForAccessibility="no">
          <Text variant="h2" color="onPrimary" accessibilityRole="none">
            {initial.toLocaleUpperCase(i18n.language)}
          </Text>
        </View>
        <View style={styles.memberText}>
          <Text variant="h3">{account.name}</Text>
          <Text variant="bodySmall" color="secondary">
            {account.email}
          </Text>
        </View>
      </View>
      <TrialNotice />
      <FormError error={deleteAccount.error} />
      <View style={styles.actions}>
        <Button
          variant="secondary"
          icon="log-out-outline"
          label={t('account.signOut')}
          onPress={() => signOut.mutate()}
          isLoading={signOut.isPending}
          isDisabled={isBusy}
          testID="account-sign-out"
        />
        <Button
          variant="ghost"
          label={t('account.delete.action')}
          onPress={confirmDelete}
          isDisabled={isBusy}
          testID="account-delete"
        />
      </View>
    </Card>
  );
}
