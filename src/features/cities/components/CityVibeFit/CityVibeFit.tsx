import { useMemo } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { ProgressBar, Section, Text } from '@/shared/ui';
import { useSelectionStore } from '@/store';
import { getVibeColor, useThemedStyles } from '@/theme';

import { makeStyles } from './CityVibeFit.styles';

import type { City, Vibe } from '@/data';

const MAX_BARS = 6;

/** The user's picks first (in priority order), then the city's strongest other vibes. */
function orderVibes(vibes: readonly Vibe[], city: City, picked: readonly string[]): Vibe[] {
  const score = (vibe: Vibe) => city.vibeScores[vibe.id] ?? 0;
  const rank = (vibe: Vibe) => {
    const index = picked.indexOf(vibe.id);
    return index === -1 ? picked.length : index;
  };
  return [...vibes].sort((a, b) => rank(a) - rank(b) || score(b) - score(a)).slice(0, MAX_BARS);
}

export function CityVibeFit({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const styles = useThemedStyles(makeStyles);
  const { data: vibes } = useVibes();
  const picked = useSelectionStore((state) => state.selectedVibes);
  const ordered = useMemo(() => orderVibes(vibes ?? [], city, picked), [vibes, city, picked]);
  if (ordered.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.vibes')}>
      {ordered.map((vibe) => {
        const score = city.vibeScores[vibe.id] ?? 0;
        const name = tc(vibe.titleKey);
        return (
          <View key={vibe.id} style={styles.row}>
            <Text variant="label" importantForAccessibility="no">
              {t('city.vibeFit', { vibe: name, score })}
            </Text>
            <ProgressBar
              value={score}
              color={getVibeColor(vibe.colorToken).tint}
              accessibilityLabel={t('city.vibeFitA11y', { vibe: name, score })}
            />
          </View>
        );
      })}
    </Section>
  );
}
