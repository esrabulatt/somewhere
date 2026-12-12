import { AccessibilityInfo, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button, Section } from '@/shared/ui';
import { confirmDestructive } from '@/shared/utils';
import { useFavoritesStore, useSelectionStore, useSettingsStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './DataSettings.styles';

type ResetAction = 'selection' | 'favorites';

function useConfirmReset() {
  const { t } = useTranslation();
  return (action: ResetAction, reset: () => void) =>
    confirmDestructive({
      title: t(`profile.confirm.${action}.title`),
      message: t(`profile.confirm.${action}.message`),
      confirmLabel: t(`profile.confirm.${action}.confirm`),
      cancelLabel: t('common.actions.cancel'),
      onConfirm: () => {
        reset();
        AccessibilityInfo.announceForAccessibility(t(`profile.confirm.${action}.done`));
      },
    });
}

/** On-device data: search criteria, saved items and the onboarding flag. */
export function DataSettings() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const confirmReset = useConfirmReset();
  const hasSelection = useSelectionStore(
    (state) => state.selectedVibes.length > 0 || Object.keys(state.preferences).length > 0,
  );
  const resetSelection = useSelectionStore((state) => state.resetSelection);
  const hasFavorites = useFavoritesStore((state) =>
    Object.values(state.ids).some((ids) => ids.length > 0),
  );
  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);
  const resetOnboarding = useSettingsStore((state) => state.resetOnboarding);

  return (
    <Section title={t('profile.data')}>
      <View style={styles.actions}>
        <Button
          variant="secondary"
          icon="refresh"
          label={t('profile.resetSelection')}
          onPress={() => confirmReset('selection', resetSelection)}
          isDisabled={!hasSelection}
          testID="profile-reset-selection"
        />
        <Button
          variant="secondary"
          icon="heart-dislike-outline"
          label={t('profile.clearFavorites')}
          onPress={() => confirmReset('favorites', clearFavorites)}
          isDisabled={!hasFavorites}
          testID="profile-clear-favorites"
        />
        <Button
          variant="ghost"
          icon="play-circle-outline"
          label={t('profile.showOnboarding')}
          onPress={resetOnboarding}
          testID="profile-show-onboarding"
        />
      </View>
    </Section>
  );
}
