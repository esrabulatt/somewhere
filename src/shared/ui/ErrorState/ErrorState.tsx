import { useTranslation } from 'react-i18next';

import { EmptyState } from '../EmptyState';

import type { IconName } from '@/shared/types';

export type ErrorStateProps = {
  /** Defaults to a friendly generic title; never pass raw technical error text. */
  title?: string;
  message?: string;
  onRetry?: () => void;
  icon?: IconName;
  testID?: string;
};

export function ErrorState({
  title,
  message,
  onRetry,
  icon = 'cloud-offline-outline',
  testID,
}: ErrorStateProps) {
  const { t } = useTranslation();
  return (
    <EmptyState
      isError
      icon={icon}
      title={title ?? t('errors.generic.title')}
      message={message ?? t('errors.generic.message')}
      {...(onRetry ? { actionLabel: t('common.actions.retry'), onActionPress: onRetry } : {})}
      {...(testID !== undefined ? { testID } : {})}
    />
  );
}
