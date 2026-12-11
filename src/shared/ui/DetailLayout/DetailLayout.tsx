import { ScrollView } from 'react-native';

import { useThemedStyles } from '@/theme';

import { EmptyState } from '../EmptyState';
import { Header } from '../Header';
import { ListSkeleton } from '../ListSkeleton';
import { QueryView } from '../QueryView';
import { Screen } from '../Screen';

import { DETAIL_SKELETON_HEIGHT, makeStyles } from './DetailLayout.styles';

import type { QueryViewSource } from '../QueryView';
import type { ReactNode } from 'react';

export type DetailLayoutProps<T> = {
  /** `data: null` means the id in the link matched nothing. */
  query: QueryViewSource<T | null>;
  onBackPress: () => void;
  notFoundTitle: string;
  notFoundMessage: string;
  /** Header actions once the item has loaded (e.g. a save button). */
  renderActions?: (item: T) => ReactNode;
  children: (item: T) => ReactNode;
};

const SKELETON_COUNT = 3;

/** Frame of every detail screen: back header, the four data states and a scrolling body. */
export function DetailLayout<T>({
  query,
  onBackPress,
  notFoundTitle,
  notFoundMessage,
  renderActions,
  children,
}: DetailLayoutProps<T>) {
  const styles = useThemedStyles(makeStyles);
  const item = query.data ?? undefined;
  return (
    <Screen edges={['top', 'left', 'right']}>
      <Header
        onBackPress={onBackPress}
        right={item !== undefined && renderActions ? renderActions(item) : undefined}
      />
      <QueryView
        query={query}
        loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={DETAIL_SKELETON_HEIGHT} />}
        empty={
          <EmptyState icon="help-circle-outline" title={notFoundTitle} message={notFoundMessage} />
        }
      >
        {(loaded) => (
          <ScrollView contentContainerStyle={styles.content}>{children(loaded)}</ScrollView>
        )}
      </QueryView>
    </Screen>
  );
}
