import { TextInput, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { MAX_BUDGET_AMOUNT } from '@/data';
import { Text } from '@/shared/ui';
import { formatAmount, formatMoney, parseAmount } from '@/shared/utils';
import { useSelectionStore } from '@/store';
import { MAX_FONT_SIZE_MULTIPLIER, useAppTheme, useThemedStyles } from '@/theme';

import { BudgetSlider } from '../BudgetSlider';

import { makeStyles } from './BudgetField.styles';

/** Whole-trip budget per person: typed exactly, or dragged on the slider. Empty is no limit. */
export function BudgetField() {
  const { t, i18n } = useTranslation();
  const { colors } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const budgetAmount = useSelectionStore((state) => state.filters.budgetAmount);
  const setBudgetAmount = useSelectionStore((state) => state.setBudgetAmount);
  const valueText =
    budgetAmount === undefined
      ? t('filters.budget.noLimit')
      : formatMoney(budgetAmount, i18n.language);

  const handleTextChange = (text: string) => {
    const amount = parseAmount(text);
    if (amount === undefined || (amount > 0 && amount <= MAX_BUDGET_AMOUNT)) {
      setBudgetAmount(amount);
    }
  };

  return (
    <View style={styles.group}>
      <View style={styles.labelRow}>
        <Text variant="label">{t('filters.budget.label')}</Text>
        <Text variant="label" color="brand" accessibilityElementsHidden>
          {valueText}
        </Text>
      </View>
      <BudgetSlider
        value={budgetAmount}
        onChange={setBudgetAmount}
        accessibilityLabel={t('filters.budget.slider')}
        accessibilityValueText={valueText}
        testID="filters-budget-slider"
      />
      <View style={styles.inputRow}>
        <TextInput
          value={budgetAmount === undefined ? '' : formatAmount(budgetAmount, i18n.language)}
          onChangeText={handleTextChange}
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
  );
}
