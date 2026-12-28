import SkiaGlobe from './SkiaGlobe';

import type { GlobeSphereProps } from './GlobeSphere.types';

/** The globe itself: see `SkiaGlobe`. On the web, `GlobeSphere.web.tsx` loads Skia first. */
export function GlobeSphere(props: GlobeSphereProps) {
  return <SkiaGlobe {...props} />;
}
