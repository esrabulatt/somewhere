/**
 * Jest accepts a single resolver, but two are needed:
 * - Reanimated/Worklets swap their `.native` files for the JS ones under Jest,
 * - React Native's preset resolver exposes `react-native` subpaths for mocking.
 * This chains them: Reanimated decides the extensions, React Native resolves.
 */
const reactNativeResolver = require('@react-native/jest-preset/jest/resolver');
const reanimatedResolver = require('react-native-reanimated/jest/resolver');

/** @type {import('jest-resolve').SyncResolver} */
module.exports = (request, options) =>
  reanimatedResolver(request, {
    ...options,
    defaultResolver: (innerRequest, innerOptions) =>
      reactNativeResolver(innerRequest, {
        ...innerOptions,
        defaultResolver: options.defaultResolver,
      }),
  });
