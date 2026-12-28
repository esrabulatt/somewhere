import { ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useCityExperiences } from '@/features/experiences';
import { ListSkeleton, QueryView, Section } from '@/shared/ui';
import { useAppTheme, useThemedStyles } from '@/theme';

import { SightPoster } from './SightPoster';

import { makeStyles, POSTER } from './CityHighlights.styles';

import type { City, Experience } from '@/data';

/** The city's highlighted experiences first, in the catalogue's order. */
function byHighlight(city: City) {
  const rank = (experience: Experience) => {
    const index = city.highlightExperienceIds.indexOf(experience.id);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };
  return (a: Experience, b: Experience) => rank(a) - rank(b);
}

/** "Must see & do": the city's experiences as a row of posters to swipe through. */
export function CityHighlights({ city }: { city: City }) {
  const { t } = useTranslation();
  const { spacing } = useAppTheme();
  const styles = useThemedStyles(makeStyles);
  const query = useCityExperiences(city.id);
  return (
    <Section title={t('city.sections.highlights')}>
      <QueryView
        query={query}
        isEmpty={(items) => items.length === 0}
        loading={<ListSkeleton count={1} itemHeight={POSTER.minHeight} />}
        empty={null}
      >
        {(experiences) => (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={POSTER.width + spacing.md}
            decelerationRate="fast"
            style={styles.row}
            contentContainerStyle={styles.rowContent}
          >
            {[...experiences].sort(byHighlight(city)).map((experience, index) => (
              <SightPoster key={experience.id} experience={experience} number={index + 1} />
            ))}
          </ScrollView>
        )}
      </QueryView>
    </Section>
  );
}
