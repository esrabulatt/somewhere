import { View } from 'react-native';

import type { ReactNode } from 'react';

/**
 * Skia draws on the GPU, which does not exist under Jest. These stand-ins keep the tree
 * shape: a canvas view and what was drawn on it. Images never load, so the globe shows its
 * stand-in disc unless a test says otherwise through `mockSkiaImage`.
 */
let loadedImage: object | null = null;

export function mockSkiaImage(image: object | null) {
  loadedImage = image;
}

export function Canvas({ children }: { children?: ReactNode }) {
  return <View testID="skia-canvas">{children}</View>;
}

function drawing(testID: string) {
  return function Drawing({ children }: { children?: ReactNode }) {
    return <View testID={testID}>{children}</View>;
  };
}

export const Fill = drawing('skia-fill');
export const Shader = drawing('skia-shader');
export const ImageShader = drawing('skia-image-shader');
export const Circle = drawing('skia-circle');

export const Skia = { RuntimeEffect: { Make: (source: string) => ({ source }) } };

export function useImage() {
  return loadedImage;
}

export enum FilterMode {
  Nearest,
  Linear,
}

export enum MipmapMode {
  None,
  Nearest,
  Linear,
}
