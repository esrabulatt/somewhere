/** A validation problem found by a cross-field check, reported to zod as a custom issue. */
export type DataIssue = {
  path: (string | number)[];
  message: string;
};
