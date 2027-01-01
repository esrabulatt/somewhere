import { PixelRatio } from 'react-native';

import * as Sharing from 'expo-sharing';

import { captureRef } from './captureView';
import { logger } from './logger';

import type { RefObject } from 'react';
import type { ViewInstance } from 'react-native';

type Size = { width: number; height: number };

/** Turns a view into a picture `size` pixels large and opens the share sheet with it. */
export async function shareImage(
  view: RefObject<ViewInstance | null>,
  size: Size,
  title: string,
): Promise<'shared' | 'failed'> {
  try {
    const ratio = PixelRatio.get();
    const path = await captureRef(view, {
      format: 'png',
      width: size.width / ratio,
      height: size.height / ratio,
    });
    const uri = path.startsWith('file://') ? path : `file://${path}`;
    await Sharing.shareAsync(uri, {
      mimeType: 'image/png',
      UTI: 'public.png',
      dialogTitle: title,
    });
    return 'shared';
  } catch (error) {
    logger.warn('Could not share the picture', error);
    return 'failed';
  }
}
