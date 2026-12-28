import 'react-native-gesture-handler/jestSetup';
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

import { initI18n } from '@/lib/i18n';

import type * as MapsMock from './jest/reactNativeMapsMock';
import type * as SkiaMock from './jest/skiaMock';
import type * as SafeAreaMock from 'react-native-safe-area-context/jest/mock';
import type * as Worklets from 'react-native-worklets';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);
jest.mock('react-native-maps', () =>
  jest.requireActual<typeof MapsMock>('./jest/reactNativeMapsMock'),
);
jest.mock('@shopify/react-native-skia', () =>
  jest.requireActual<typeof SkiaMock>('./jest/skiaMock'),
);
jest.mock(
  'react-native-safe-area-context',
  () => jest.requireActual<typeof SafeAreaMock>('react-native-safe-area-context/jest/mock').default,
);
// Gesture Handler asks Worklets for the UI runtime, which only exists on device.
jest.mock('react-native-worklets', () => ({
  ...jest.requireActual<typeof Worklets>('react-native-worklets'),
  getUIRuntimeHolder: () => ({}),
}));

beforeAll(async () => {
  await initI18n('tr');
});
