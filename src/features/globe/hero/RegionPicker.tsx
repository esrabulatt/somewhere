import { useEffect, useRef } from 'react';

import { Pressable, ScrollView, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import { useReducedMotion } from 'react-native-reanimated';

import { Text } from '@/shared/ui';
import { haptics } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { continentOf, CONTINENTS, subregionsOf } from '../engine';
import { PlanetButton } from './PlanetButton';

import { makeStyles } from './RegionPicker.styles';

import type { RegionSummary } from '../engine';
import type { DestinationArea } from '@/data';
import type { ScrollViewInstance } from 'react-native';

type SubregionProps = {
  label: string;
  isSelected: boolean;
  /** No cities there yet: quieter, and said out loud. */
  isSoon?: boolean;
  onPress: () => void;
  testID: string;
};

function Subregion({ label, isSelected, isSoon = false, onPress, testID }: SubregionProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={isSoon ? t('globe.soonA11y', { region: label }) : label}
      accessibilityState={{ checked: isSelected }}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      style={({ pressed }) => [
        styles.subregion,
        isSelected && styles.subregionSelected,
        pressed && styles.pressed,
      ]}
      testID={testID}
    >
      {isSelected && <View style={styles.subregionDot} />}
      <Text
        variant="label"
        color={isSelected ? 'accent' : isSoon ? 'muted' : 'secondary'}
        numberOfLines={1}
        style={styles.subregionLabel}
      >
        {label}
      </Text>
    </Pressable>
  );
}

type RegionPickerProps = {
  /** `all` without a region filter; null when the filter matches no single region. */
  selected: DestinationArea | 'all' | null;
  summaries: readonly RegionSummary[];
  onSelect: (region: DestinationArea | 'all') => void;
};

/**
 * The optional region filter, and the way to choose a region without aiming at the globe: a
 * row of small planets for anywhere, Türkiye and the continents. The chosen one gets an orbit
 * and a moon; a continent with subregions opens them on a track below.
 */
export function RegionPicker({ selected, summaries, onSelect }: RegionPickerProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const continent = selected === null || selected === 'all' ? null : continentOf(selected);
  const subregions = continent === null ? [] : subregionsOf(continent);
  const { spacing } = useAppTheme();
  const isReducedMotion = useReducedMotion();
  const rowRef = useRef<ScrollViewInstance>(null);
  const places = useRef(new Map<DestinationArea, number>());

  // The chosen planet comes into full view, whichever way its region was chosen.
  useEffect(() => {
    const x = continent === null ? 0 : places.current.get(continent);
    if (x !== undefined) {
      const peek = spacing.xxxl;
      rowRef.current?.scrollTo({ x: Math.max(0, x - peek), animated: !isReducedMotion });
    }
  }, [continent, isReducedMotion, spacing.xxxl]);

  const cityCount = (region: DestinationArea) =>
    summaries.find((item) => item.area === region)?.cityCount;
  // Subregions are part of their continent, so only the first level adds up.
  const total = CONTINENTS.reduce((sum, region) => sum + (cityCount(region) ?? 0), 0);

  const describe = (label: string, count: number | undefined) => {
    if (count === undefined) {
      return { label, caption: null, accessibilityLabel: label };
    }
    if (count === 0) {
      return {
        label,
        caption: t('globe.callout.soonAction'),
        accessibilityLabel: t('globe.soonA11y', { region: label }),
        isSoon: true,
      };
    }
    const caption = t('globe.callout.cities', { count });
    return { label, caption, accessibilityLabel: `${label}, ${caption}` };
  };

  return (
    <View style={styles.regions}>
      <ScrollView
        ref={rowRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.row}
        contentContainerStyle={styles.rowContent}
        accessibilityRole="radiogroup"
        accessibilityLabel={t('globe.regionsA11y')}
      >
        <PlanetButton
          planet="all"
          {...describe(t('globe.anywhere'), summaries.length === 0 ? undefined : total)}
          isSelected={selected === 'all'}
          onPress={() => onSelect('all')}
          testID="globe-region-all"
        />
        {CONTINENTS.map((region) => (
          <PlanetButton
            key={region}
            planet={region}
            {...describe(t(`travel.area.${region}`), cityCount(region))}
            isSelected={region === continent}
            onPress={() => onSelect(region)}
            onPlace={(x) => places.current.set(region, x)}
            testID={`globe-region-${region}`}
          />
        ))}
      </ScrollView>
      {continent !== null && subregions.length > 0 && (
        <View
          style={styles.subregions}
          accessibilityRole="radiogroup"
          accessibilityLabel={t('globe.subregionsA11y', { region: t(`travel.area.${continent}`) })}
        >
          <Subregion
            label={t('globe.whole', { region: t(`travel.area.${continent}`) })}
            isSelected={selected === continent}
            onPress={() => onSelect(continent)}
            testID={`globe-subregion-${continent}`}
          />
          {subregions.map((region) => (
            <Subregion
              key={region}
              label={t(`travel.area.${region}`)}
              isSelected={selected === region}
              isSoon={cityCount(region) === 0}
              onPress={() => onSelect(region)}
              testID={`globe-subregion-${region}`}
            />
          ))}
        </View>
      )}
    </View>
  );
}
