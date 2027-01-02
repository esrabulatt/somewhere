import { Linking, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { LINKS } from '@/shared/constants';
import { Button, Section } from '@/shared/ui';
import { logger } from '@/shared/utils';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './AboutLinks.styles';

function open(url: string): void {
  Linking.openURL(url).catch((error: unknown) => logger.warn('Could not open the page', error));
}

/** The authors of the photos, whose licences ask for credit, and the privacy policy. */
export function AboutLinks() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <Section title={t('profile.about')}>
      <View style={styles.actions}>
        <Button
          variant="secondary"
          icon="images-outline"
          label={t('profile.photoCredits')}
          onPress={() => open(LINKS.photoCredits)}
          testID="profile-photo-credits"
        />
        <Button
          variant="secondary"
          icon="shield-checkmark-outline"
          label={t('profile.privacy')}
          onPress={() => open(LINKS.privacy)}
          testID="profile-privacy"
        />
      </View>
    </Section>
  );
}
