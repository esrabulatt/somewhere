import { normalizeInput } from '../normalizeInput';

describe('normalizeInput', () => {
  it('drops repeats, keeps the first pick and caps the count at three', () => {
    expect(
      normalizeInput({ selectedVibes: ['sea', 'food', 'sea', 'culture', 'nature'] }).selectedVibes,
    ).toEqual(['sea', 'food', 'culture']);
  });

  it('defaults preferences to none', () => {
    expect(normalizeInput({ selectedVibes: ['sea'] }).preferences).toEqual({});
  });
});
