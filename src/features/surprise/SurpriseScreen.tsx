import { useMemo, useState } from 'react';

import { ScrollView, View } from 'react-native';

import { Image } from 'expo-image';
import { useIsFocused, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { countryContentKey } from '@/data';
import { useCities } from '@/features/cities';
import { useHasVibeSelection, useRecommendations } from '@/features/recommendations';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { Button, CoverCaption, EmptyState, Header, ListSkeleton, Screen, Text } from '@/shared/ui';
import { haptics } from '@/shared/utils';
import { useAppTheme, useThemedStyles } from '@/theme';

import { pickSurprise } from './pickSurprise';
import { useShake } from './useShake';

import { makeStyles } from './SurpriseScreen.styles';

import type { City } from '@/data';

type Option = { id: string; city: City; score?: number };

/** The user's own matches once they picked experiences, otherwise every city. */
function useOptions(): { options: Option[]; isLoading: boolean } {
  const hasSelection = useHasVibeSelection();
  const matches = useRecommendations();
  const cities = useCities();
  const options = useMemo<Option[]>(
    () =>
      hasSelection && matches.data !== undefined && matches.data.length > 0
        ? matches.data.map(({ city, matchScore }) => ({ id: city.id, city, score: matchScore }))
        : (cities.data ?? []).map((city) => ({ id: city.id, city })),
    [hasSelection, matches.data, cities.data],
  );
  const isLoading = cities.isPending || (hasSelection && matches.isPending);
  return { options, isLoading };
}

function Surprise({ options }: { options: readonly Option[] }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const { motion } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const isFocused = useIsFocused();
  const [shown, setShown] = useState<Option[]>(() => {
    const first = pickSurprise(options, []);
    return first === undefined ? [] : [first];
  });
  const current = shown.at(-1);
  const showAnother = () => {
    const next = pickSurprise(
      options,
      shown.map(({ id }) => id),
    );
    if (next !== undefined) {
      haptics.light();
      setShown([...shown, next]);
    }
  };
  useShake(showAnother, isFocused);

  if (current === undefined) {
    return null;
  }
  const { city, score } = current;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Animated.View
        // A new key replays the entrance for each city, even the same one again.
        key={shown.length}
        entering={ZoomIn.springify().damping(motion.spring.damping)}
        style={styles.reveal}
      >
        <View style={styles.photo} testID={`surprise-${city.id}`}>
          <Image
            source={city.coverImageUrl}
            placeholder={city.blurhash === undefined ? null : { blurhash: city.blurhash }}
            contentFit="cover"
            transition={motion.durationBase}
            style={styles.image}
            accessible={false}
          />
          <CoverCaption
            eyebrow={`${city.region}, ${tc(countryContentKey(city.countryCode))}`}
            title={city.name}
          />
        </View>
        {score !== undefined && (
          <Text variant="label" color="accent">
            {t('surprise.match', { score: Math.round(score) })}
          </Text>
        )}
        <Text variant="body" color="secondary">
          {tc(city.summaryKey)}
        </Text>
      </Animated.View>
      <View style={styles.actions}>
        <Button
          label={t('surprise.visit')}
          icon="arrow-forward"
          iconPosition="end"
          isFullWidth
          onPress={() => router.push(ROUTES.city(city.id))}
          testID="surprise-visit"
        />
        <Button
          variant="secondary"
          label={t('surprise.another')}
          icon="dice-outline"
          isFullWidth
          onPress={showAnother}
          testID="surprise-another"
        />
        <Text variant="caption" color="muted" isCentered>
          {t('surprise.shakeHint')}
        </Text>
      </View>
    </ScrollView>
  );
}

const SKELETON_HEIGHT = 420;

/** One city at a time, for those who would rather be surprised than search. */
export function SurpriseScreen() {
  const { t } = useTranslation();
  const goBack = useGoBack();
  const { options, isLoading } = useOptions();
  return (
    <Screen>
      <Header title={t('surprise.title')} onBackPress={goBack} />
      {isLoading ? (
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={t('common.states.loading')}
        >
          <ListSkeleton count={1} itemHeight={SKELETON_HEIGHT} />
        </View>
      ) : options.length === 0 ? (
        <EmptyState
          icon="cloud-offline-outline"
          title={t('surprise.empty.title')}
          message={t('surprise.empty.message')}
        />
      ) : (
        <Surprise options={options} />
      )}
    </Screen>
  );
}
