import type { RefObject } from 'react';
import type { ViewInstance } from 'react-native';

/** Saves the view as a picture and returns the file's path. Sizes are in points. */
export function captureRef(
  view: RefObject<ViewInstance | null>,
  options: { format: 'png'; width: number; height: number },
): Promise<string>;
