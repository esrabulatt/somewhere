import { ScrollView } from 'react-native';

import { useThemedStyles } from '@/theme';

import { CollapsingHeader } from '../CollapsingHeader';
import { EmptyState } from '../EmptyState';
import { Header } from '../Header';
import { ListSkeleton } from '../ListSkeleton';
import { ParallaxScrollView } from '../ParallaxScrollView';
import { QueryView } from '../QueryView';
import { Screen } from '../Screen';

import { DETAIL_SKELETON_HEIGHT, makeStyles } from './DetailLayout.styles';

import type { CoverCaptionProps } from '../CoverCaption';
import type { CoverImage } from '../ParallaxScrollView';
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
  /** A cover photo turns the body into a parallax scroll view. */
  getCover?: (item: T) => CoverImage;
  /** A title set on the cover photo (only with `getCover`). */
  getCoverCaption?: (item: T) => CoverCaptionProps;
  /** A bar pinned under the page once the item has loaded (e.g. its main actions). */
  renderFooter?: (item: T) => ReactNode;
  children: (item: T) => ReactNode;
};

const SKELETON_COUNT = 3;

/**
 * Frame of every detail screen: back header, the four data states and a scrolling body.
 * With a cover photo the loaded page runs edge to edge: the photo goes up behind the status
 * bar and a bar with the back button and the title stays pinned on top as it scrolls.
 * An optional footer stays pinned under the page.
 */
export function DetailLayout<T>({
  query,
  onBackPress,
  notFoundTitle,
  notFoundMessage,
  renderActions,
  getCover,
  getCoverCaption,
  renderFooter,
  children,
}: DetailLayoutProps<T>) {
  const styles = useThemedStyles(makeStyles);
  const item = query.data ?? undefined;
  const actions = item !== undefined && renderActions ? renderActions(item) : undefined;
  const footer = item !== undefined && renderFooter ? renderFooter(item) : null;
  if (item !== undefined && getCover) {
    const caption = getCoverCaption?.(item);
    return (
      <Screen edges={['left', 'right']}>
        <ParallaxScrollView
          cover={getCover(item)}
          isUnderStatusBar
          {...(caption && { caption })}
          renderOverlay={(offset, coverHeight) => (
            <CollapsingHeader
              offset={offset}
              coverHeight={coverHeight}
              onBackPress={onBackPress}
              {...(caption && { title: caption.title })}
              {...(actions !== undefined && { right: actions })}
            />
          )}
        >
          {children(item)}
        </ParallaxScrollView>
        {footer}
      </Screen>
    );
  }
  return (
    <Screen edges={['top', 'left', 'right']}>
      <Header onBackPress={onBackPress} right={actions} />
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
      {footer}
    </Screen>
  );
}
