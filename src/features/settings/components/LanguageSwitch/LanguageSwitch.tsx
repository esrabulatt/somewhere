import { Pressable, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { SUPPORTED_LANGUAGES } from '@/shared/constants';
import { Text } from '@/shared/ui';
import { useSettingsStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './LanguageSwitch.styles';

export type LanguageSwitchProps = {
  /** Set where the switch lies on a photo rather than on the screen's background. */
  isOnImage?: boolean;
};

/** TR | EN: changes the app's language in one tap, without opening the profile. */
export function LanguageSwitch({ isOnImage = false }: LanguageSwitchProps) {
  const { t, i18n } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  return (
    <View style={styles.root}>
      {SUPPORTED_LANGUAGES.map((language) => {
        const isSelected = i18n.language === language;
        return (
          <Pressable
            key={language}
            accessibilityRole="button"
            accessibilityLabel={t(`profile.languages.${language}`)}
            accessibilityState={{ selected: isSelected }}
            onPress={() => setLanguage(language)}
            style={({ pressed }) => [
              styles.option,
              isSelected && styles.selected,
              pressed && styles.pressed,
            ]}
            testID={`language-${language}`}
          >
            <Text variant="label" color={isOnImage ? 'onImage' : 'primary'}>
              {language.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
