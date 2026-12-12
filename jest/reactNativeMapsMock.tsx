import { View } from 'react-native';

import type { ReactNode } from 'react';

/**
 * react-native-maps renders native views that do not exist under Jest. These stand-ins keep
 * the tree shape and expose what tests check: markers by title and whether a path is drawn.
 */
function MapView({ children }: { children?: ReactNode }) {
  return <View testID="map-view">{children}</View>;
}

export function Marker({ title }: { title?: string }) {
  return <View testID="map-marker" accessibilityLabel={title} />;
}

export function Polyline() {
  return <View testID="map-polyline" />;
}

export default MapView;
