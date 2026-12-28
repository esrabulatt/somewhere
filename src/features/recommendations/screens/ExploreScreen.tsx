import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { EmptyState, ErrorState, ListSkeleton, QueryView, Screen } from '@/shared/ui';

import { ExploreResults } from './ExploreResults';
import { useHasVibeSelection, useRecommendations } from '../hooks/useRecommendations';

import { RESULT_SKELETON_HEIGHT } from './ExploreScreen.styles';

const SKELETON_COUNT = 3;

/** Explore tab: cities ranked for the current vibe picks and trip details. */
export function ExploreScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const hasSelection = useHasVibeSelection();
  const query = useRecommendations();

  return (
    <Screen edges={['top', 'left', 'right']}>
      {hasSelection ? (
        <QueryView
          query={query}
          // A search always finds something, so an empty answer is a fault, not a result.
          isEmpty={(results) => results.length === 0}
          loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={RESULT_SKELETON_HEIGHT} />}
          empty={<ErrorState onRetry={() => void query.refetch()} />}
        >
          {(results) => <ExploreResults results={results} />}
        </QueryView>
      ) : (
        <EmptyState
          icon="sparkles-outline"
          title={t('results.noSelection.title')}
          message={t('results.noSelection.message')}
          actionLabel={t('results.noSelection.action')}
          onActionPress={() => router.navigate(ROUTES.discover)}
        />
      )}
    </Screen>
  );
}
