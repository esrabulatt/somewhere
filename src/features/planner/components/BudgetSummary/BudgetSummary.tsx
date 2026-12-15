import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { ProgressBar, Text } from '@/shared/ui';
import { formatMoney } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './BudgetSummary.styles';

import type { BudgetFit, TripCostBreakdown } from '@/features/planner';

type BudgetSummaryProps = {
  cost: TripCostBreakdown;
  fit: BudgetFit;
  /** Lists what the total is made of. */
  isDetailed?: boolean;
};

const PERCENT = 100;

function FitNote({ fit }: { fit: BudgetFit }) {
  const { t, i18n } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  if (fit.kind === 'none') {
    return (
      <Text variant="bodySmall" color="secondary">
        {t('planner.budget.none')}
      </Text>
    );
  }
  const fits = fit.kind === 'fits';
  const color = fits ? theme.colors.success : theme.colors.error;
  const amount = formatMoney(fits ? fit.remaining : fit.excess, i18n.language);
  return (
    <View style={styles.fit} testID="plan-budget-fit">
      <View style={styles.fitTitle}>
        <Ionicons
          name={fits ? 'checkmark-circle' : 'alert-circle'}
          size={theme.sizes.iconSm}
          color={color}
        />
        <Text variant="label" color={fits ? 'success' : 'error'}>
          {fits ? t('planner.budget.fits') : t('planner.budget.over')}
        </Text>
      </View>
      <ProgressBar
        value={Math.min(fit.share, 1) * PERCENT}
        color={color}
        accessibilityLabel={t('planner.budget.shareA11y', {
          percent: Math.round(fit.share * PERCENT),
        })}
      />
      <Text variant="bodySmall" color="secondary">
        {fits ? t('planner.budget.remaining', { amount }) : t('planner.budget.excess', { amount })}
      </Text>
    </View>
  );
}

/** The trip's total, one person's share and how it sits against their budget. */
export function BudgetSummary({ cost, fit, isDetailed = false }: BudgetSummaryProps) {
  const { t, i18n } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const money = (amount: number) => formatMoney(amount, i18n.language);
  const rows = [
    { key: 'travel', amount: cost.travel },
    { key: 'stay', amount: cost.stay },
    { key: 'spending', amount: cost.spending },
  ] as const;
  return (
    <View style={styles.root}>
      <View style={styles.total} accessibilityLiveRegion="polite">
        <Text variant="caption" color="secondary">
          {t('planner.budget.total')}
        </Text>
        <Text variant="h1" testID="plan-total">
          {money(cost.total)}
        </Text>
        <Text variant="bodySmall" color="secondary">
          {t('planner.budget.perPerson', {
            amount: money(cost.perPerson),
            span: t('planner.budget.span', { count: cost.days, nights: cost.nights }),
          })}
        </Text>
      </View>
      {isDetailed && (
        <View style={styles.rows}>
          {rows.map((row) => (
            <View key={row.key} style={styles.row}>
              <Text variant="bodySmall" color="secondary">
                {t(`planner.budget.parts.${row.key}`)}
              </Text>
              <Text variant="label">{money(row.amount)}</Text>
            </View>
          ))}
        </View>
      )}
      <FitNote fit={fit} />
    </View>
  );
}
