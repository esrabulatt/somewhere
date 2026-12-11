const BASE83 =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~';
const MIN_LENGTH = 6;

/**
 * Structural blurhash check: base83 characters only, and the exact length that the size
 * flag (first character) implies. It does not decode the image, so it is cheap enough to
 * run on every record coming from the data layer.
 */
export function isValidBlurhash(hash: string): boolean {
  if (hash.length < MIN_LENGTH) {
    return false;
  }
  for (const char of hash) {
    if (!BASE83.includes(char)) {
      return false;
    }
  }
  const sizeFlag = BASE83.indexOf(hash.charAt(0));
  const componentsX = (sizeFlag % 9) + 1;
  const componentsY = Math.floor(sizeFlag / 9) + 1;
  return hash.length === 4 + 2 * componentsX * componentsY;
}
