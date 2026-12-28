import { WithSkiaWeb } from '@shopify/react-native-skia/lib/module/web';

import type { GlobeSphereProps } from './GlobeSphere.types';

/** Where the browser finds Skia's engine: copied to `public/` on install. */
const SKIA_WEB = { locateFile: (file: string) => `/${file}` };

/**
 * On the web Skia's engine (CanvasKit) loads first, then the globe: the globe's module makes
 * its shader as soon as it loads, so it may only be imported once Skia is ready.
 */
export function GlobeSphere(props: GlobeSphereProps) {
  return (
    <WithSkiaWeb
      getComponent={() => import('./SkiaGlobe')}
      opts={SKIA_WEB}
      componentProps={props}
    />
  );
}
