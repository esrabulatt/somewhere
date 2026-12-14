import { useCallback, useMemo } from 'react';

import { useTranslation } from 'react-i18next';

import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { formatMoney } from '@/shared/utils';

import type { Explanation } from '../engine';

/**
 * Turns an engine explanation into a sentence: ids in its params become translated labels
 * (vibe titles from the catalogue, budget/season/... from the travel vocabulary).
 */
export function useExplanationText(): (explanation: Explanation) => string {
  const { t, i18n } = useTranslation();
  const tc = useContentTranslation();
  const { data: vibes } = useVibes();
  const vibeTitleKeys = useMemo(
    () => new Map(vibes?.map((vibe) => [vibe.id, vibe.titleKey])),
    [vibes],
  );

  return useCallback(
    (explanation: Explanation) => {
      const { params } = explanation;
      const vibeKey = 'vibe' in params ? vibeTitleKeys.get(params.vibe) : undefined;
      return t(explanation.key, {
        ...params,
        ...('vibe' in params && { vibe: vibeKey === undefined ? params.vibe : tc(vibeKey) }),
        ...('budget' in params && { budget: t(`travel.budget.${params.budget}`) }),
        ...('season' in params && { season: t(`travel.season.${params.season}`) }),
        ...('travelers' in params && { travelers: t(`travel.travelers.${params.travelers}`) }),
        ...('style' in params && { style: t(`travel.style.${params.style}`) }),
        ...('transport' in params && { transport: t(`travel.transport.${params.transport}`) }),
        ...('estimate' in params && { estimate: formatMoney(params.estimate, i18n.language) }),
      });
    },
    [t, tc, vibeTitleKeys, i18n.language],
  );
}
