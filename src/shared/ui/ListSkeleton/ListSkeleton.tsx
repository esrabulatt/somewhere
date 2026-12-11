import { View } from 'react-native';

import { useThemedStyles } from '@/theme';

import { Skeleton } from '../Skeleton';

import { makeStyles } from './ListSkeleton.styles';

export type ListSkeletonProps = {
  count: number;
  itemHeight: number;
};

/** A column of card-shaped skeletons for list screens. */
export function ListSkeleton({ count, itemHeight }: ListSkeletonProps) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} height={itemHeight} radius="xl" />
      ))}
    </View>
  );
}
