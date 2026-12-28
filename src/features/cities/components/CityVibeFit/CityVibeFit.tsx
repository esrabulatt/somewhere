import { useMemo } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useCityExperiences } from '@/features/experiences';
import { useVibes } from '@/features/vibes';
import { Section } from '@/shared/ui';
import { useSelectionStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { orderVibes, pictureVibes } from './pickVibes';
import { VibeTile } from './VibeTile';

import { makeStyles } from './CityVibeFit.styles';

import type { City, Vibe } from '@/data';

/** How many tiles stack beside the best one; the rest share the row below. */
const SIDE_COUNT = 2;

/** How well the city fits each vibe, as a mosaic of its own photos led by its best vibe. */
export function CityVibeFit({ city }: { city: City }) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const { data: vibes } = useVibes();
  const { data: experiences } = useCityExperiences(city.id);
  const picked = useSelectionStore((state) => state.selectedVibes);
  const ordered = useMemo(() => orderVibes(vibes ?? [], city, picked), [vibes, city, picked]);
  const pictures = useMemo(
    () => pictureVibes(ordered, city, experiences ?? []),
    [ordered, city, experiences],
  );
  const [best, ...others] = ordered;
  if (best === undefined) {
    return null;
  }
  const tile = (vibe: Vibe) => (
    <VibeTile
      key={vibe.id}
      vibe={vibe}
      score={city.vibeScores[vibe.id] ?? 0}
      picture={pictures.get(vibe.id) ?? vibe}
      isPicked={picked.includes(vibe.id)}
      isBest={vibe === best}
    />
  );
  const side = others.slice(0, SIDE_COUNT);
  const below = others.slice(SIDE_COUNT);
  return (
    <Section title={t('city.sections.vibes')}>
      <View style={styles.mosaic}>
        <View style={styles.row}>
          {tile(best)}
          {side.length > 0 && <View style={styles.side}>{side.map(tile)}</View>}
        </View>
        {below.length > 0 && <View style={styles.row}>{below.map(tile)}</View>}
      </View>
    </Section>
  );
}
