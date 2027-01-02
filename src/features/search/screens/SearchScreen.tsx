import { useMemo, useState } from 'react';

import { FlatList, TextInput, View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { countryContentKey } from '@/data';
import { useCities } from '@/features/cities';
import { translateContent, useContentTranslation } from '@/lib';
import { ROUTES, SUPPORTED_LANGUAGES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import {
  EmptyState,
  Header,
  IconButton,
  ListRow,
  ListSkeleton,
  QueryView,
  Screen,
  Text,
} from '@/shared/ui';
import { MAX_FONT_SIZE_MULTIPLIER, useAppTheme, useThemedStyles } from '@/theme';

import { searchItems } from '../engine';

import { makeStyles } from './SearchScreen.styles';

import type { Searchable } from '../engine';
import type { City } from '@/data';

const SKELETON_COUNT = 6;
const SKELETON_HEIGHT = 72;

/** Names are kept in Turkish; ids carry the international one ("rome" for Roma). */
function describeCity(city: City): Searchable {
  const countryKey = countryContentKey(city.countryCode);
  return {
    names: [city.name, city.id],
    places: [
      city.region,
      ...SUPPORTED_LANGUAGES.map((language) => translateContent(countryKey, language)),
    ],
  };
}

function Results({ cities, text }: { cities: City[]; text: string }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const sorted = useMemo(
    () => [...cities].sort((a, b) => a.name.localeCompare(b.name, 'tr')),
    [cities],
  );
  const found = useMemo(() => searchItems(sorted, text, describeCity), [sorted, text]);
  return (
    <FlatList
      data={found}
      keyExtractor={(city) => city.id}
      renderItem={({ item }) => (
        <ListRow
          icon="location-outline"
          title={item.name}
          subtitle={`${item.region}, ${tc(countryContentKey(item.countryCode))}`}
          onPress={() => router.push(ROUTES.city(item.id))}
          testID={`search-city-${item.id}`}
        />
      )}
      ListHeaderComponent={
        found.length === 0 ? undefined : (
          <Text variant="caption" color="secondary" accessibilityLiveRegion="polite">
            {t('region.count', { count: found.length })}
          </Text>
        )
      }
      ListEmptyComponent={
        <EmptyState
          icon="search-outline"
          title={t('search.empty.title')}
          message={t('search.empty.message')}
        />
      }
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      testID="search-results"
    />
  );
}

/** Finds a city by its name, region or country. Lists every city until something is typed. */
export function SearchScreen() {
  const { t } = useTranslation();
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const goBack = useGoBack(ROUTES.discover);
  const query = useCities();
  const [text, setText] = useState('');
  return (
    <Screen edges={['top', 'left', 'right']}>
      <Header title={t('search.title')} onBackPress={goBack} />
      <View style={styles.field}>
        <Ionicons name="search" size={sizes.iconMd} color={colors.textMuted} />
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder={t('search.placeholder')}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={t('search.title')}
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
          autoFocus
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          style={styles.input}
          testID="search-input"
        />
        {text !== '' && (
          <IconButton
            icon="close-circle"
            color={colors.textSecondary}
            accessibilityLabel={t('search.clear')}
            onPress={() => setText('')}
            testID="search-clear"
          />
        )}
      </View>
      <QueryView
        query={query}
        loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={SKELETON_HEIGHT} />}
        empty={null}
      >
        {(cities) => <Results cities={cities} text={text} />}
      </QueryView>
    </Screen>
  );
}
