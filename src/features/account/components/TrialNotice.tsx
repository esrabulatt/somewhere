import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './TrialNotice.styles';

/** Says that no real account is made yet. Remove it together with the trial client. */
export function TrialNotice() {
  const { t } = useTranslation();
  const { colors, sizes } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root}>
      <Ionicons name="flask-outline" size={sizes.iconMd} color={colors.primary} />
      <Text variant="caption" style={styles.text}>
        {t('account.trial')}
      </Text>
    </View>
  );
}
