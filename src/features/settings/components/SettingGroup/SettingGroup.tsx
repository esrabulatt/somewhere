import { OptionGroup } from '@/features/preferences';

export type SettingGroupProps<T extends string> = {
  title: string;
  options: readonly T[];
  value: T;
  getLabel: (option: T) => string;
  onChange: (option: T) => void;
};

/** A required single choice: tapping the selected option keeps it selected. */
export function SettingGroup<T extends string>({ onChange, value, ...rest }: SettingGroupProps<T>) {
  return (
    <OptionGroup
      {...rest}
      selected={value}
      onChange={(option) => {
        if (option !== undefined) {
          onChange(option);
        }
      }}
    />
  );
}
