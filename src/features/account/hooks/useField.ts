import { useState } from 'react';

import type { FieldError, FieldRule } from '../services/fieldRules';

export type Field = {
  value: string;
  error: FieldError | undefined;
  onChangeText: (value: string) => void;
  /** Shows the field's problem, if any, and tells whether it may be sent. */
  validate: () => boolean;
};

/** One form field: problems appear when the form is sent and clear as the user types. */
export function useField(rule: FieldRule): Field {
  const [value, setValue] = useState('');
  const [error, setError] = useState<FieldError>();
  return {
    value,
    error,
    onChangeText: (next) => {
      setValue(next);
      setError(undefined);
    },
    validate: () => {
      const problem = rule(value);
      setError(problem);
      return problem === undefined;
    },
  };
}

/** Checks every field, so all problems show at once rather than one per try. */
export function validateAll(fields: readonly Field[]): boolean {
  return fields.map((field) => field.validate()).every(Boolean);
}
