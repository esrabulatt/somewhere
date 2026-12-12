/**
 * Extends app.json with values that come from the environment. app.json cannot read
 * environment variables, so the Google Maps key for Android builds is added here.
 * Expo Go needs no key; iOS uses Apple Maps and needs none either.
 */
module.exports = ({ config }) => {
  const androidGoogleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!androidGoogleMapsApiKey) {
    return config;
  }
  return {
    ...config,
    plugins: [...(config.plugins ?? []), ['react-native-maps', { androidGoogleMapsApiKey }]],
  };
};
