import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Chip, Text } from '@/shared/ui';
import { useSelectionStore } from '@/store';
import { useThemedStyles } from '@/theme';

import { ABROAD_AREAS, areasForScope, scopeOf, TRIP_SCOPES } from '../tripOptions';

import { makeStyles } from './TripScopePicker.styles';

import type { DestinationArea } from '@/data';

/** All, home or abroad; abroad can be narrowed to some regions (at least one stays on). */
export function TripScopePicker() {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const areas = useSelectionStore((state) => state.filters.areas);
  const setAreas = useSelectionStore((state) => state.setAreas);
  const scope = scopeOf(areas);

  const toggleRegion = (area: DestinationArea) => {
    const current = areas ?? ABROAD_AREAS;
    const next = current.includes(area)
      ? current.filter((item) => item !== area)
      : [...current, area];
    if (next.length > 0) {
      setAreas(next);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.group}>
        <Text variant="label">{t('filters.scope.label')}</Text>
        <View style={styles.chips}>
          {TRIP_SCOPES.map((item) => (
            <Chip
              key={item}
              label={t(`filters.scope.${item}`)}
              isSelected={scope === item}
              onPress={() => setAreas(areasForScope(item))}
              testID={`filters-scope-${item}`}
            />
          ))}
        </View>
      </View>
      {scope === 'abroad' && (
        <View style={styles.group}>
          <Text variant="label">{t('filters.areas.label')}</Text>
          <View style={styles.chips}>
            {ABROAD_AREAS.map((area) => (
              <Chip
                key={area}
                label={t(`travel.area.${area}`)}
                isSelected={areas?.includes(area) ?? false}
                onPress={() => toggleRegion(area)}
                testID={`filters-area-${area}`}
              />
            ))}
          </View>
          <Text variant="caption" color="secondary">
            {t('filters.areas.hint')}
          </Text>
        </View>
      )}
    </View>
  );
}
