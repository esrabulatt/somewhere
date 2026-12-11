/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testPathIgnorePatterns: ['/node_modules/', '/.expo/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/index.ts',
    '!src/**/*.styles.ts',
    '!src/**/__tests__/**',
    '!src/**/*.d.ts',
    '!src/shared/constants/**',
  ],
  coverageThreshold: {
    global: {
      lines: 80,
    },
  },
};
