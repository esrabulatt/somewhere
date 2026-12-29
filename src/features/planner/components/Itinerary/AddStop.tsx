import { useState } from 'react';

import { View } from 'react-native';

import { useTranslation } from 'react-i18next';

import { Button, Chip } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './Itinerary.styles';

import type { PlannedStop } from '@/features/planner';

type AddStopProps = {
  dayNumber: number;
  stops: readonly PlannedStop[];
  onAdd: (stop: PlannedStop) => void;
};

/** Opens the places that can still be added to this day; a tap adds one at its end. */
export function AddStop({ dayNumber, stops, onAdd }: AddStopProps) {
  const { t } = useTranslation();
  const styles = useThemedStyles(makeStyles);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <View style={styles.add}>
      <Button
        variant="ghost"
        icon={isOpen ? 'chevron-up' : 'add'}
        label={t(isOpen ? 'planner.itinerary.addClose' : 'planner.itinerary.add')}
        onPress={() => setIsOpen(!isOpen)}
        testID={`plan-add-${dayNumber}`}
      />
      {isOpen && (
        <View style={styles.chips}>
          {stops.map((stop) => (
            <Chip
              key={stop.key}
              icon="add"
              label={stop.name}
              accessibilityHint={t('planner.itinerary.addHint', { day: dayNumber })}
              onPress={() => onAdd(stop)}
              testID={`plan-add-${dayNumber}-${stop.key}`}
            />
          ))}
        </View>
      )}
    </View>
  );
}
