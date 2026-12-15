import { useMemo } from 'react';

import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { useVibes } from '@/features/vibes';
import { useContentTranslation } from '@/lib';
import { Section, Text } from '@/shared/ui';
import { isIconName } from '@/shared/utils';
import { useSelectionStore } from '@/store';
import { getVibeColor, useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityVibeFit.styles';

import type { City, Vibe } from '@/data';

const MAX_BADGES = 6;

/**
 * The user's picks first (in priority order), then the city's strongest other vibes. Vibes
 * the city does not offer at all are left out; "Things to know" already flags a missed pick.
 */
function orderVibes(vibes: readonly Vibe[], city: City, picked: readonly string[]): Vibe[] {
  const score = (vibe: Vibe) => city.vibeScores[vibe.id] ?? 0;
  const rank = (vibe: Vibe) => {
    const index = picked.indexOf(vibe.id);
    return index === -1 ? picked.length : index;
  };
  return vibes
    .filter((vibe) => score(vibe) > 0)
    .sort((a, b) => rank(a) - rank(b) || score(b) - score(a))
    .slice(0, MAX_BADGES);
}

/** How well the city fits each vibe, as a row of compact coloured badges. */
export function CityVibeFit({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const { data: vibes } = useVibes();
  const picked = useSelectionStore((state) => state.selectedVibes);
  const ordered = useMemo(() => orderVibes(vibes ?? [], city, picked), [vibes, city, picked]);
  if (ordered.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.vibes')}>
      <View style={styles.badges}>
        {ordered.map((vibe) => {
          const score = city.vibeScores[vibe.id] ?? 0;
          const name = tc(vibe.titleKey);
          return (
            <View
              key={vibe.id}
              accessible
              accessibilityLabel={t('city.vibeFitA11y', { vibe: name, score })}
              style={[styles.badge, { backgroundColor: getVibeColor(vibe.colorToken).tint }]}
              testID={`city-vibe-${vibe.id}`}
            >
              <Ionicons
                name={isIconName(vibe.icon) ? vibe.icon : 'sparkles-outline'}
                size={theme.sizes.iconSm}
                color={theme.colors.onImage}
              />
              <Text variant="caption" color="onImage" style={styles.label}>
                {t('city.vibeFit', { vibe: name, score })}
              </Text>
            </View>
          );
        })}
      </View>
    </Section>
  );
}
