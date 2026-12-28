import { Pressable, View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from '../screens/HomeScreen.styles';

/** The wordmark, and a two-line menu button that opens the profile and its settings. */
export function HomeTopBar() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.topBar}>
      <Text variant="h3" accessibilityRole="text">
        {t('home.brand')}
      </Text>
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
  );
}
