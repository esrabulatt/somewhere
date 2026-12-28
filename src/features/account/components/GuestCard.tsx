import { View } from 'react-native';

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/shared/constants';
import { Button, ImageScrim, KenBurnsImage, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';
import coverPhoto from '@assets/images/landing-cover.jpg';

import { makeStyles } from './AccountCard.styles';

/** The invitation to join, over a photo. Joining is never required. */
export function GuestCard() {
  const { t } = useTranslation();
  const router = useRouter();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.cover} testID="account-guest">
      <KenBurnsImage source={coverPhoto} />
      <ImageScrim />
      <View style={styles.coverText}>
        <Text variant="h2" color="onImage">
          {t('account.guest.title')}
        </Text>
        <Text variant="bodySmall" color="onImage">
          {t('account.guest.message')}
        </Text>
        <View style={styles.actions}>
          <Button
            label={t('account.signUp.submit')}
            onPress={() => router.push(ROUTES.signUp)}
            testID="account-sign-up"
          />
          <Button
            variant="secondary"
            label={t('account.signIn.submit')}
            onPress={() => router.push(ROUTES.signIn)}
            testID="account-sign-in"
          />
        </View>
      </View>
    </View>
  );
}
