import { ScrollView } from 'react-native';

import Constants from 'expo-constants';
import { useTranslation } from 'react-i18next';

import { AccountCard } from '@/features/account';
import { SUPPORTED_LANGUAGES } from '@/shared/constants';
import { Screen, Text } from '@/shared/ui';
import { useSettingsStore } from '@/store';
import { themePreferences, useThemedStyles } from '@/theme';

import { DataSettings } from '../components/DataSettings';
import { SettingGroup } from '../components/SettingGroup';

import { makeStyles } from './ProfileScreen.styles';

const SYSTEM = 'system';
const LANGUAGE_OPTIONS = [SYSTEM, ...SUPPORTED_LANGUAGES] as const;

/** Profile tab: language, theme and local data, with the optional account on top. */
export function ProfileScreen() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const language = useSettingsStore((state) => state.language);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const themePreference = useSettingsStore((state) => state.themePreference);
  const setThemePreference = useSettingsStore((state) => state.setThemePreference);
  const version = Constants.expoConfig?.version;

  return (
    <Screen edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="h1" accessibilityRole="header">
          {t('profile.title')}
        </Text>
        <AccountCard />
        <SettingGroup
          title={t('profile.language')}
          options={LANGUAGE_OPTIONS}
          value={language ?? SYSTEM}
          getLabel={(option) => t(`profile.languages.${option}`)}
          onChange={(option) => setLanguage(option === SYSTEM ? null : option)}
        />
        <SettingGroup
          title={t('profile.theme')}
          options={themePreferences}
          value={themePreference}
          getLabel={(option) => t(`profile.themes.${option}`)}
          onChange={setThemePreference}
        />
        <DataSettings />
        {version !== undefined && (
          <Text variant="caption" color="muted">
            {t('profile.version', { version })}
          </Text>
        )}
      </ScrollView>
    </Screen>
  );
}
