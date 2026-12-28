import { useEffect, useMemo } from 'react';

import { Pressable, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import { GestureDetector } from 'react-native-gesture-handler';

import { useAppTheme, useThemedStyles } from '@/theme';

import { GLOBE_REGIONS, project } from '../engine';
import { GlobePin } from './GlobePin';
import { GlobeSphere } from './GlobeSphere';
import { RegionCallout } from './RegionCallout';
import { TURN_DURATION_FACTOR, useGlobeView } from './useGlobeView';

import { makeStageLayout, makeStyles, PIN_TOUCH_SIZE } from './GlobeStage.styles';

import type { RegionSummary } from '../engine';
import type { DestinationArea } from '@/data';
import type { GestureResponderEvent } from 'react-native';

/** Room around the globe for its glow, as a share of the diameter. */
const GLOW_RATIO = 0.12;
/**
 * A chosen region is turned to just below the centre (this many degrees), leaving room above
 * it for the callout.
 */
const CALLOUT_ROOM = 12;

type GlobeStageProps = {
  /** The stage's size; the globe may reach past its edges, which cut it off. */
  width: number;
  height: number;
  diameter: number;
  /** Where the globe's centre sits in the stage. */
  centre: { x: number; y: number };
  summaries: readonly RegionSummary[];
  selected: DestinationArea | null;
  /** The region whose callout is open; the globe turns to it. */
  openRegion: DestinationArea | null;
  onSelect: (area: DestinationArea) => void;
  /** The globe was dragged, or tapped away from the pins. */
  onDismiss: () => void;
  onExplore: (area: DestinationArea) => void;
};

/**
 * The turning globe with its region pins. Dragging spins it; a pin (or a tap near one, or a
 * chip) turns its region to the middle and opens a callout about it.
 */
export function GlobeStage({
  width,
  height,
  diameter,
  centre,
  summaries,
  selected,
  openRegion,
  onSelect,
  onDismiss,
  onExplore,
}: GlobeStageProps) {
  const { t } = useTranslation();
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const radius = diameter / 2;
  const glow = Math.round(diameter * GLOW_RATIO);
  const { latitude, longitude, gesture, turnTo } = useGlobeView(radius, onDismiss);

  const layout = useMemo(
    () => makeStageLayout({ height, diameter, glow, x: centre.x, y: centre.y }),
    [centre.x, centre.y, diameter, glow, height],
  );

  // Whichever way a region is chosen (pin, tap, chip), the globe turns it to the middle.
  useEffect(() => {
    const region = GLOBE_REGIONS.find((item) => item.area === openRegion);
    if (region) {
      turnTo({ latitude: region.latitude + CALLOUT_ROOM, longitude: region.longitude });
    }
  }, [openRegion, turnTo]);
  const anchor = {
    x: centre.x,
    y: centre.y + radius * Math.sin((CALLOUT_ROOM * Math.PI) / 180),
  };

  /** A tap on the globe picks the nearest pin facing the viewer, or closes the callout. */
  const pickAt = (event: GestureResponderEvent) => {
    const { locationX, locationY } = event.nativeEvent;
    const view = { latitude: latitude.get(), longitude: longitude.get() };
    const nearest = GLOBE_REGIONS.map((region) => {
      const point = project(region.latitude, region.longitude, view, radius);
      const distance = Math.hypot(radius + point.x - locationX, radius + point.y - locationY);
      return { region, distance, depth: point.depth };
    })
      .filter((item) => item.depth > 0 && item.distance < PIN_TOUCH_SIZE)
      .sort((a, b) => a.distance - b.distance)[0];
    if (nearest) {
      onSelect(nearest.region.area);
    } else {
      onDismiss();
    }
  };

  const openSummary = summaries.find((item) => item.area === openRegion);
  return (
    <GestureDetector gesture={gesture}>
      <View
        style={[styles.stage, layout.stage]}
        accessibilityLabel={t('globe.a11y')}
        testID="globe-stage"
      >
        <View style={styles.clip} pointerEvents="box-none">
          <View
            style={[styles.sphere, layout.sphere]}
            pointerEvents="none"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <GlobeSphere size={diameter} glow={glow} latitude={latitude} longitude={longitude} />
          </View>
          <Pressable
            style={[styles.tapArea, layout.tapArea]}
            onPress={pickAt}
            accessible={false}
            testID="globe-surface"
          />
          {GLOBE_REGIONS.map((region) => {
            const summary = summaries.find((item) => item.area === region.area);
            return (
              <GlobePin
                key={region.area}
                region={region}
                isSoon={summary !== undefined && summary.cityCount === 0}
                isSelected={region.area === selected}
                accessibilityLabel={t(`travel.area.${region.area}`)}
                latitude={latitude}
                longitude={longitude}
                radius={radius}
                centre={centre}
                onPress={() => onSelect(region.area)}
              />
            );
          })}
        </View>
        {openSummary !== undefined && (
          <RegionCallout
            key={openSummary.area}
            summary={openSummary}
            anchor={anchor}
            stage={{ width, height }}
            delay={motion.durationSlow * TURN_DURATION_FACTOR}
            onExplore={() => onExplore(openSummary.area)}
          />
        )}
      </View>
    </GestureDetector>
  );
}
