import type { LatLng } from '@/shared/types';

export type MapPoint = { id: string; title: string; coordinates: LatLng };

export type PlaceMapProps = {
  /** Map pins, in order; pass a memoised array. Nothing is drawn when the list is empty. */
  points: readonly MapPoint[];
  /** Opens centred here at city zoom (e.g. a city's centre) instead of framing every pin. */
  center?: LatLng;
  /** Joins the points with a line, in order (a route's stops). */
  isPathShown?: boolean;
  /** Spoken summary; the map itself is hidden from screen readers (lists carry the same data). */
  accessibilityLabel: string;
  testID?: string;
};
