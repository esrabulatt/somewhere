import { isValidBlurhash } from '@/shared/utils';

describe('isValidBlurhash', () => {
  it('accepts a well-formed 4x3 hash', () => {
    expect(isValidBlurhash('LEHV6nWB2yk8pyo0adR*.7kCMdnj')).toBe(true);
  });

  it('rejects hashes that are too short', () => {
    expect(isValidBlurhash('LEHV6')).toBe(false);
  });

  it('rejects characters outside base83', () => {
    expect(isValidBlurhash('LEHV6nWB2yk8pyo0adR*.7kCMdn!')).toBe(false);
  });

  it('rejects a length that does not match the size flag', () => {
    expect(isValidBlurhash('LEHV6nWB2yk8pyo0adR*.7kCMd')).toBe(false);
  });
});
