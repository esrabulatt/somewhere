import { ScrollView } from 'react-native';

import Constants from 'expo-constants';
import { useTranslation } from 'react-i18next';

import { SUPPORTED_LANGUAGES } from '@/shared/constants';
import { Screen, Text } from '@/shared/ui';
import { useSettingsStore } from '@/store';
import { themePreferences, useThemedStyles } from '@/theme';

import { AboutLinks } from '../components/AboutLinks';
import { DataSettings } from '../components/DataSettings';
import { SettingGroup } from '../components/SettingGroup';

import { makeStyles } from './ProfileScreen.styles';

const SYSTEM = 'system';
const LANGUAGE_OPTIONS = [SYSTEM, ...SUPPORTED_LANGUAGES] as const;

/** Profile tab: language, theme and local data. */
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
        <AboutLinks />
        {version !== undefined && (
          <Text variant="caption" color="muted">
            {t('profile.version', { version })}
          </Text>
        )}
      </ScrollView>
    </Screen>
  );
}
