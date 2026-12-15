import { View } from 'react-native';

import { Chip, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './TripCalculator.styles';

export type PickerOption<T> = {
  value: T;
  label: string;
  isDisabled?: boolean;
};

type OptionPickerProps<T> = {
  label: string;
  options: readonly PickerOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
  testID: string;
};

/** A labelled row of chips where exactly one is picked. */
export function OptionPicker<T extends string | number>({
  label,
  options,
  selected,
  onSelect,
  testID,
}: OptionPickerProps<T>) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.picker} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text variant="label" color="secondary">
        {label}
      </Text>
      <View style={styles.chips}>
        {options.map((option) => (
          <Chip
            key={option.value}
            label={option.label}
            isSelected={option.value === selected}
            isDisabled={option.isDisabled ?? false}
            onPress={() => onSelect(option.value)}
            testID={`${testID}-${option.value}`}
          />
        ))}
      </View>
    </View>
  );
}
