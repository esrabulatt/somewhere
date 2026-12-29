import { useState } from 'react';

import { Pressable, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { useSelectionStore } from '@/store';
import { globeColors, useAppTheme, useThemedStyles } from '@/theme';

import { regionAreas, regionForAreas } from '../engine';
import { GlobeStage } from '../stage';
import { RegionPicker } from './RegionPicker';
import { StarField } from './StarField';
import { useRegionSummaries } from './useRegionSummaries';

import { makeStyles, placeGlobe } from './GlobeHero.styles';

import type { RegionChoice } from '../engine';
import type { DestinationArea } from '@/data';

type GlobeHeroProps = {
  /** The globe card's size. */
  width: number;
  height: number;
  /** The round button at the foot of the card: on to the next section. */
  onScrollCue: () => void;
};

/**
 * A card of night sky with the Earth on its right, and the regions under it. A pin and its
 * planet are the same choice, kept in the search filters for the steps that follow: a pin
 * turns the globe there and opens a callout about the region, a planet opens its cities.
 */
export function GlobeHero({ width, height, onScrollCue }: GlobeHeroProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const filters = useSelectionStore((state) => state.filters);
  const setAreas = useSelectionStore((state) => state.setAreas);
  const [openRegion, setOpenRegion] = useState<DestinationArea | null>(null);
  const summaries = useRegionSummaries();
  const selected = regionForAreas(filters.areas);
  const { diameter, centre } = placeGlobe(width, height);

  const select = (region: RegionChoice) => {
    setAreas(region === 'all' ? undefined : regionAreas(region));
    setOpenRegion(region === 'all' ? null : region);
  };

  const explore = (region: RegionChoice) =>
    router.push(ROUTES.region(region, filters.budgetAmount));

  const open = (region: RegionChoice) => {
    select(region);
    setOpenRegion(null);
    explore(region);
  };

  return (
    <View style={styles.root}>
      <View style={styles.card} testID="globe-card">
        <LinearGradient
          colors={[globeColors.space, globeColors.spaceGlow, globeColors.space]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={styles.sky}
        />
        <StarField width={width} height={height} />
        <GlobeStage
          width={width}
          height={height}
          diameter={diameter}
          centre={centre}
          summaries={summaries}
          selected={selected === 'all' ? null : selected}
          openRegion={openRegion}
          onSelect={select}
          onDismiss={() => setOpenRegion(null)}
          onExplore={explore}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('home.scrollCue')}
          onPress={onScrollCue}
          style={({ pressed }) => [styles.cue, pressed && styles.pressed]}
          testID="home-scroll-cue"
        >
          <Ionicons name="arrow-down" size={sizes.iconLg} color={globeColors.onCue} />
        </Pressable>
      </View>
      <RegionPicker selected={selected} summaries={summaries} onOpen={open} onSelect={select} />
    </View>
  );
}
