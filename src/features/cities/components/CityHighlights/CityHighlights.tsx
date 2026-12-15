import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useCityExperiences } from '@/features/experiences';
import { useContentTranslation } from '@/lib';
import { ROUTES } from '@/shared/constants';
import { useFormatDuration } from '@/shared/hooks';
import { ListRow, ListSkeleton, QueryView, Section } from '@/shared/ui';

import type { City, Experience } from '@/data';

const ROW_HEIGHT = 72;
const SKELETON_COUNT = 3;

/** The city's highlighted experiences first, in the catalogue's order. */
function byHighlight(city: City) {
  const rank = (experience: Experience) => {
    const index = city.highlightExperienceIds.indexOf(experience.id);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };
  return (a: Experience, b: Experience) => rank(a) - rank(b);
}

/** "Must see & do": the city's experiences with a line on each, its duration and cost. */
export function CityHighlights({ city }: { city: City }) {
  const { t } = useTranslation();
  const tc = useContentTranslation();
  const router = useRouter();
  const formatDuration = useFormatDuration();
  const query = useCityExperiences(city.id);
  return (
    <Section title={t('city.sections.highlights')}>
      <QueryView
        query={query}
        isEmpty={(items) => items.length === 0}
        loading={<ListSkeleton count={SKELETON_COUNT} itemHeight={ROW_HEIGHT} />}
        empty={null}
      >
        {(experiences) =>
          [...experiences].sort(byHighlight(city)).map((experience) => (
            <ListRow
              key={experience.id}
              icon="star-outline"
              title={tc(experience.titleKey)}
              subtitle={tc(experience.descriptionKey)}
              detail={t('city.sightDetail', {
                duration: formatDuration(experience.durationMinutes),
                price: t(`experience.priceLevels.${experience.priceLevel}`),
              })}
              onPress={() => router.push(ROUTES.experience(experience.id))}
            />
          ))
        }
      </QueryView>
    </Section>
  );
}
