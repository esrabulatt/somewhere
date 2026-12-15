import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { MAX_SELECTED_VIBES } from '@/shared/constants';
import { Button, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './SelectionFooter.styles';

export type SelectionFooterProps = {
  count: number;
  isLimitMessageVisible: boolean;
  onClear: () => void;
  onContinue: () => void;
};

export function SelectionFooter({
  count,
  isLimitMessageVisible,
  onClear,
  onContinue,
}: SelectionFooterProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const hasSelection = count > 0;
  return (
    <View style={styles.root}>
      {isLimitMessageVisible && (
        <Text variant="bodySmall" color="accent" accessibilityLiveRegion="polite">
          {t('vibes.selection.limitReached', { max: MAX_SELECTED_VIBES })}
        </Text>
      )}
      <View style={styles.row}>
        <Text variant="label" color="secondary" style={styles.count}>
          {t('vibes.selection.count', { count, max: MAX_SELECTED_VIBES })}
        </Text>
        <Button
          variant="ghost"
          isCompact
          label={t('vibes.selection.clear')}
          onPress={onClear}
          isDisabled={!hasSelection}
        />
      </View>
      <Button
        label={t('vibes.selection.continue')}
        icon="arrow-forward"
        onPress={onContinue}
        isDisabled={!hasSelection}
        isFullWidth
        {...(!hasSelection && { accessibilityHint: t('vibes.selection.continueHint') })}
        testID="vibes-continue"
      />
    </View>
  );
}
