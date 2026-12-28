import { View } from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';

import { explanationId, useExplanationText, useRecommendations } from '@/features/recommendations';
import { Card, ProgressBar, Section, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { makeStyles } from './CityMatch.styles';

import type { IconName } from '@/shared/types';

function Line({ icon, color, text }: { icon: IconName; color: string; text: string }) {
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.line}>
      <Ionicons name={icon} size={theme.sizes.iconMd} color={color} />
      <Text variant="body" color="secondary" style={styles.lineText}>
        {text}
      </Text>
    </View>
  );
}

/** "Why it suits you", shown only when the city is among the current recommendations. */
export function CityMatch({ cityId }: { cityId: string }) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const explain = useExplanationText();
  const { data } = useRecommendations();
  const result = data?.find((item) => item.city.id === cityId);
  if (!result) {
    return null;
  }
  return (
    <>
      <Section title={t('city.sections.why')}>
        <ProgressBar
          value={result.matchScore}
          accessibilityLabel={t('results.matchA11y', { score: result.matchScore })}
        />
        {result.reasons.map((reason) => (
          <Line
            key={explanationId(reason)}
            icon="checkmark-circle"
            color={theme.colors.success}
            text={explain(reason)}
          />
        ))}
      </Section>
      {result.caveats.length > 0 && (
        <Section title={t('city.sections.caveats')}>
          <Card style={styles.caveats}>
            {result.caveats.map((caveat) => (
              <Line
                key={explanationId(caveat)}
                icon="information-circle"
                color={theme.colors.warning}
                text={explain(caveat)}
              />
            ))}
          </Card>
        </Section>
      )}
    </>
  );
}
