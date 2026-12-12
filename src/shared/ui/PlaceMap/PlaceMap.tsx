import { useMemo } from 'react';

import { View } from 'react-native';

import MapView, { Marker, Polyline } from 'react-native-maps';

import { regionForPoints } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './PlaceMap.styles';

import type { PlaceMapProps } from './PlaceMap.types';

/** A small map framing every point. Pan and zoom are off so it never steals page scrolling. */
export function PlaceMap({
  points,
  isPathShown = false,
  accessibilityLabel,
  testID,
}: PlaceMapProps) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const region = useMemo(() => {
    const [first, ...rest] = points;
    return first === undefined
      ? null
      : regionForPoints([first.coordinates, ...rest.map((point) => point.coordinates)]);
  }, [points]);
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
        style={styles.map}
        region={region}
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
