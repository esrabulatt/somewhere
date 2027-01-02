import { Pressable, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { LanguageSwitch } from '@/features/settings';
import { ROUTES } from '@/shared/constants';
import { IconButton, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from '../screens/HomeScreen.styles';

/** The wordmark, city search, the language switch and a two-line menu button that opens the profile and its settings. */
export function HomeTopBar() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.topBar}>
      <Text variant="h3" accessibilityRole="text" numberOfLines={1} style={styles.brand}>
        {t('home.brand')}
      </Text>
      <View style={styles.topBarActions}>
        <IconButton
          icon="search"
          accessibilityLabel={t('search.open')}
          onPress={() => router.push(ROUTES.search)}
          testID="home-search"
        />
        <LanguageSwitch />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('home.menu')}
          onPress={() => router.navigate(ROUTES.profile)}
          style={({ pressed }) => [styles.menu, pressed && styles.menuPressed]}
          testID="home-menu"
        >
          <View style={styles.menuLine} />
          <View style={[styles.menuLine, styles.menuLineShort]} />
        </Pressable>
      </View>
    </View>
  );
}
