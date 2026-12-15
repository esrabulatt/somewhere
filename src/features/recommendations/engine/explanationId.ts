import type { Explanation } from './types';

/**
 * A stable id for one explanation line. The i18n key alone repeats (two strong vibes share
 * `why.strongVibe`), so the raw params are part of it; use it as a React list key.
 */
export function explanationId(explanation: Explanation): string {
  return [explanation.key, ...Object.values(explanation.params)].join(':');
}
