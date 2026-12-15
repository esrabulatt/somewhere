import { useCallback, useEffect, useMemo, useRef } from 'react';

import { View } from 'react-native';

import MapView, { Marker, Polyline } from 'react-native-maps';

import { regionAround, regionForPoints } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './PlaceMap.styles';

import type { PlaceMapProps } from './PlaceMap.types';

/**
 * A small map framing every point (or centred on `center`). Pan and zoom are off so it never
 * steals page scrolling. The region is applied again once the map is ready: on iOS a region
 * given before the map has laid out is dropped and the map opens on the whole world.
 */
export function PlaceMap({
  points,
  center,
  isPathShown = false,
  accessibilityLabel,
  testID,
}: PlaceMapProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const mapRef = useRef<MapView>(null);
  const region = useMemo(() => {
    const [first, ...rest] = points;
    if (first === undefined) {
      return null;
    }
    const coordinates = points.map((point) => point.coordinates);
    return center === undefined
      ? regionForPoints([first.coordinates, ...rest.map((point) => point.coordinates)])
      : regionAround(center, coordinates);
  }, [points, center]);
  const frame = useCallback(() => {
    if (region !== null) {
      mapRef.current?.animateToRegion(region, 0);
    }
  }, [region]);
  useEffect(frame, [frame]);
  if (region === null) {
    return null;
  }
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={styles.root}
      testID={testID}
    >
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        onMapReady={frame}
        scrollEnabled={false}
        zoomEnabled={false}
        rotateEnabled={false}
        pitchEnabled={false}
        userInterfaceStyle={theme.scheme}
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden
      >
        {isPathShown && (
          <Polyline
            coordinates={points.map((point) => point.coordinates)}
            strokeColor={theme.colors.primary}
            strokeWidth={theme.sizes.mapStrokeWidth}
          />
        )}
        {points.map((point) => (
          <Marker
            key={point.id}
            coordinate={point.coordinates}
            title={point.title}
            pinColor={theme.colors.accent}
          />
        ))}
      </MapView>
    </View>
  );
}
