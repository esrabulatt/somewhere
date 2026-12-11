import { View } from 'react-native';

import { Chip, Text } from '@/shared/ui';
import { useThemedStyles } from '@/theme';

import { makeStyles } from './OptionGroup.styles';

export type OptionGroupProps<T extends string | number> = {
  title: string;
  options: readonly T[];
  selected: T | undefined;
  getLabel: (option: T) => string;
  /** Called with `undefined` when the selected option is tapped again. */
  onChange: (option: T | undefined) => void;
};

/** A single-choice question answered with chips; choosing is optional. */
export function OptionGroup<T extends string | number>({
  title,
  options,
  selected,
  getLabel,
  onChange,
}: OptionGroupProps<T>) {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root} accessibilityRole="radiogroup" accessibilityLabel={title}>
      <Text variant="h3" accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.options}>
        {options.map((option) => (
          <Chip
            key={String(option)}
            label={getLabel(option)}
            isSelected={option === selected}
            onPress={() => onChange(option === selected ? undefined : option)}
          />
        ))}
      </View>
    </View>
  );
}
