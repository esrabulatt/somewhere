import { ScrollView, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ROUTES } from '@/shared/constants';
import { useGoBack } from '@/shared/hooks';
import { CoverCaption, IconButton, KenBurnsImage, Screen, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';
import coverPhoto from '@assets/images/landing-cover.jpg';

import { TrialNotice } from './TrialNotice';

import { makeStyles } from './AccountLayout.styles';

import type { ReactNode } from 'react';

export type AccountLayoutProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
};

/** The shared look of the membership screens: a photo cover, the trial notice and a form. */
export function AccountLayout({ eyebrow, title, subtitle, children }: AccountLayoutProps) {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const goBack = useGoBack(ROUTES.profile);
  return (
    <Screen edges={['left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.cover}>
          <KenBurnsImage source={coverPhoto} />
          <CoverCaption eyebrow={eyebrow} title={title} titleVariant="h1" />
          <View style={[styles.back, { top: insets.top + spacing.sm }]}>
            <IconButton
              icon="chevron-back"
              color={colors.onImage}
              accessibilityLabel={t('common.actions.back')}
              accessibilityHint={t('common.a11y.backHint')}
              onPress={goBack}
              testID="account-back"
            />
          </View>
        </View>
        <View style={styles.form}>
          <Text variant="body" color="secondary">
            {subtitle}
          </Text>
          <TrialNotice />
          {children}
        </View>
      </ScrollView>
    </Screen>
  );
}
