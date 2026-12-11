import { useCallback, useRef, useState } from 'react';

import type { FlatList, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

/** Tracks the visible page of a horizontal, paging FlatList and can move it forward. */
export function useOnboardingPager<T>(pageCount: number, pageWidth: number) {
  const listRef = useRef<FlatList<T>>(null);
  const [index, setIndex] = useState(0);

  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      setIndex(Math.round(event.nativeEvent.contentOffset.x / pageWidth));
    },
    [pageWidth],
  );

  const goNext = useCallback(() => {
    const next = Math.min(index + 1, pageCount - 1);
    listRef.current?.scrollToIndex({ index: next, animated: true });
    setIndex(next);
  }, [index, pageCount]);

  return { listRef, index, isLast: index === pageCount - 1, handleScrollEnd, goNext };
}
