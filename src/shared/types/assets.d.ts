/** Bundled images resolve to a Metro asset id that `expo-image` and `Image` accept as a source. */
declare module '*.jpg' {
  const source: number;
  export default source;
}

declare module '*.png' {
  const source: number;
  export default source;
}
