import { ScrollView, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button, Header, IconButton, Screen, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { PreferenceGroups } from './PreferenceGroups';
import { usePreferencesDraft } from '../hooks/usePreferencesDraft';

import { makeStyles } from './PreferencesScreen.styles';

/** Optional trip details, shown as a modal between vibe selection and results. */
export function PreferencesScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  const { draft, update, clear, commit, discard } = usePreferencesDraft();

  const showResults = (save: () => void) => {
    save();
    router.dismissTo(ROUTES.explore);
  };

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Header
        title={t('preferences.title')}
        right={
          <IconButton
            icon="close"
            accessibilityLabel={t('common.actions.close')}
            onPress={router.back}
          />
        }
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="body" color="secondary">
          {t('preferences.subtitle')}
        </Text>
        <PreferenceGroups draft={draft} onChange={update} />
        <Button
          variant="ghost"
          label={t('preferences.actions.clear')}
          icon="refresh"
          onPress={clear}
        />
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.grow}>
          <Button
            variant="secondary"
            label={t('preferences.actions.skip')}
            onPress={() => showResults(discard)}
            isFullWidth
          />
        </View>
        <View style={styles.grow}>
          <Button
            label={t('preferences.actions.show')}
            onPress={() => showResults(commit)}
            isFullWidth
            testID="preferences-show"
          />
        </View>
      </View>
    </Screen>
  );
}
