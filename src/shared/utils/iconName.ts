import Ionicons from '@expo/vector-icons/Ionicons';

import type { IconName } from '@/shared/types';

/** Icon names come from data, so they are checked before reaching the icon component. */
export function isIconName(name: string): name is IconName {
  return Object.hasOwn(Ionicons.glyphMap, name);
}
