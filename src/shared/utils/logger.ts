/**
 * The only place allowed to touch the console (see eslint.config.js). Output is limited to
 * development builds so nothing leaks into production logs.
 */
type LogArgs = readonly unknown[];

export const logger = {
  warn: (...args: LogArgs): void => {
    if (__DEV__) {
      console.warn(...args);
    }
  },
  error: (...args: LogArgs): void => {
    if (__DEV__) {
      console.error(...args);
    }
  },
};
