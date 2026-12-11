import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useThemedStyles } from '@/theme';

import { makeStyles } from './PageDots.styles';

export type PageDotsProps = {
  count: number;
  activeIndex: number;
};

/** Page position as dots; screen readers hear "Page 2 of 3" instead. */
export function PageDots({ count, activeIndex }: PageDotsProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  return (
    <View
      accessible
      accessibilityLabel={t('onboarding.a11y.page', { current: activeIndex + 1, total: count })}
      style={styles.root}
    >
      {Array.from({ length: count }, (_, index) => (
        <View key={index} style={[styles.dot, index === activeIndex && styles.active]} />
      ))}
    </View>
  );
}
