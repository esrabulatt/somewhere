import { TextInput, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { DESTINATION_AREAS, MAX_BUDGET_AMOUNT } from '@/data';
import { Chip, Text } from '@/shared/ui';
import { formatAmount, parseAmount } from '@/shared/utils';
import { useSelectionStore } from '@/store';
import { MAX_FONT_SIZE_MULTIPLIER, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './TripFiltersPanel.styles';

/**
 * Budget (whole trip, per person) and destination areas, asked before the vibes. Both are
 * optional; they are hard limits on the recommendations, not preferences.
 */
export function TripFiltersPanel() {
  const { t, i18n } = useTranslation();
  const { colors } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const budgetAmount = useSelectionStore((state) => state.filters.budgetAmount);
  const areas = useSelectionStore((state) => state.filters.areas);
  const setBudgetAmount = useSelectionStore((state) => state.setBudgetAmount);
  const toggleArea = useSelectionStore((state) => state.toggleArea);

  const handleBudgetChange = (text: string) => {
    const amount = parseAmount(text);
    if (amount === undefined || (amount > 0 && amount <= MAX_BUDGET_AMOUNT)) {
      setBudgetAmount(amount);
    }
  };

  return (
    <View style={styles.root}>
      <Text variant="h3" accessibilityRole="header">
        {t('filters.title')}
      </Text>
      <View style={styles.group}>
        <Text variant="label">{t('filters.budget.label')}</Text>
        <View style={styles.inputRow}>
          <TextInput
            value={budgetAmount === undefined ? '' : formatAmount(budgetAmount, i18n.language)}
            onChangeText={handleBudgetChange}
            placeholder={t('filters.budget.placeholder')}
            placeholderTextColor={colors.textMuted}
            keyboardType="number-pad"
            inputMode="numeric"
            returnKeyType="done"
            maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
            accessibilityLabel={t('filters.budget.label')}
            accessibilityHint={t('filters.budget.hint')}
            style={styles.input}
            testID="filters-budget"
          />
          <Text variant="body" color="secondary" accessibilityElementsHidden>
            {t('filters.budget.currency')}
          </Text>
        </View>
        <Text variant="caption" color="secondary">
          {t('filters.budget.hint')}
        </Text>
      </View>
      <View style={styles.group}>
        <Text variant="label">{t('filters.areas.label')}</Text>
        <View style={styles.chips}>
          {DESTINATION_AREAS.map((area) => (
            <Chip
              key={area}
              label={t(`travel.area.${area}`)}
              isSelected={areas?.includes(area) ?? false}
              onPress={() => toggleArea(area)}
              testID={`filters-area-${area}`}
            />
          ))}
        </View>
        <Text variant="caption" color="secondary">
          {t('filters.areas.hint')}
        </Text>
      </View>
    </View>
  );
}
