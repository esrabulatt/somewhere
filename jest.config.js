/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  resolver: '<rootDir>/jest/resolver.js',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/.expo/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/index.ts',
    '!src/**/*.styles.ts',
    '!src/**/__tests__/**',
    '!src/**/*.d.ts',
    '!src/shared/constants/**',
    '!src/test/**',
  ],
  coverageThreshold: {
    global: {
      lines: 80,
    },
  },
};
