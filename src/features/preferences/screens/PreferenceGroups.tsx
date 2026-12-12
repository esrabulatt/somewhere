import { useTranslation } from 'react-i18next';

import { OptionGroup } from '../components/OptionGroup';
import {
  BUDGET_LEVELS,
  DURATION_LABELS,
  DURATION_OPTIONS,
  SEASONS,
  TRANSPORT_MODES,
  TRAVEL_STYLES,
  TRAVELER_TYPES,
} from '../options';

import type { TravelPreferences } from '@/data';

export type PreferenceGroupsProps = {
  draft: TravelPreferences;
  onChange: <K extends keyof TravelPreferences>(
    key: K,
    value: TravelPreferences[K] | undefined,
  ) => void;
};

export function PreferenceGroups({ draft, onChange }: PreferenceGroupsProps) {
  const { t } = useTranslation();
  return (
    <>
      <OptionGroup
        title={t('preferences.sections.duration')}
        options={DURATION_OPTIONS}
        selected={DURATION_OPTIONS.find((days) => days === draft.durationDays)}
        getLabel={(days) => t(`preferences.durations.${DURATION_LABELS[days]}`)}
        onChange={(days) => onChange('durationDays', days)}
      />
      <OptionGroup
        title={t('preferences.sections.budget')}
        options={BUDGET_LEVELS}
        selected={draft.budget}
        getLabel={(budget) => t(`preferences.budgetOptions.${budget}`)}
        onChange={(budget) => onChange('budget', budget)}
      />
      <OptionGroup
        title={t('preferences.sections.travelers')}
        options={TRAVELER_TYPES}
        selected={draft.travelers}
        getLabel={(travelers) => t(`travel.travelers.${travelers}`)}
        onChange={(travelers) => onChange('travelers', travelers)}
      />
      <OptionGroup
        title={t('preferences.sections.style')}
        options={TRAVEL_STYLES}
        selected={draft.travelStyle}
        getLabel={(style) => t(`travel.style.${style}`)}
        onChange={(style) => onChange('travelStyle', style)}
      />
      <OptionGroup
        title={t('preferences.sections.season')}
        options={SEASONS}
        selected={draft.season}
        getLabel={(season) => t(`travel.season.${season}`)}
        onChange={(season) => onChange('season', season)}
      />
      <OptionGroup
        title={t('preferences.sections.transport')}
        options={TRANSPORT_MODES}
        selected={draft.transport}
        getLabel={(transport) => t(`travel.transport.${transport}`)}
        onChange={(transport) => onChange('transport', transport)}
      />
    </>
  );
}
