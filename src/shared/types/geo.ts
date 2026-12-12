/** A point on the map, in degrees. Matches the shape of catalogue coordinates. */
export type LatLng = { latitude: number; longitude: number };

/** The visible area of a map: its centre and how many degrees it spans. */
export type MapRegion = LatLng & { latitudeDelta: number; longitudeDelta: number };
