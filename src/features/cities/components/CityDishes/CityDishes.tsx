import { ScrollView, View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Section, Text } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { DishCard } from './DishCard';

import { DISH_CARD, makeStyles } from './CityDishes.styles';

import type { City, Dish } from '@/data';

/** One row of cards to swipe through, under its own small title. */
function TasteRow({ title, dishes }: { title: string; dishes: Dish[] }) {
  const { spacing } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  if (dishes.length === 0) {
    return null;
  }
  return (
    <View style={styles.group}>
      <Text variant="eyebrow" color="secondary" accessibilityRole="header">
        {title}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={DISH_CARD.width + spacing.md}
        decelerationRate="fast"
        style={styles.row}
        contentContainerStyle={styles.rowContent}
      >
        {dishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </ScrollView>
    </View>
  );
}

/** "What to eat and drink": the city's well-known foods, then its drinks. */
export function CityDishes({ city }: { city: City }) {
  const { t } = useTranslation();
  const dishes = city.dishes ?? [];
  if (dishes.length === 0) {
    return null;
  }
  return (
    <Section title={t('city.sections.dishes')}>
      <TasteRow
        title={t('city.taste.foods')}
        dishes={dishes.filter((dish) => dish.kind === 'food')}
      />
      <TasteRow
        title={t('city.taste.drinks')}
        dishes={dishes.filter((dish) => dish.kind === 'drink')}
      />
    </Section>
  );
}
