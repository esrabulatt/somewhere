import { MAX_SELECTED_VIBES } from '@/shared/constants';

import { ENGINE_CONFIG } from '../config';

describe('ENGINE_CONFIG', () => {
  it('has one weight set per possible selection size, each summing to 1', () => {
    expect(ENGINE_CONFIG.vibeOrderWeights).toHaveLength(MAX_SELECTED_VIBES);
    ENGINE_CONFIG.vibeOrderWeights.forEach((weights, index) => {
      expect(weights).toHaveLength(index + 1);
      expect(weights.reduce((sum, w) => sum + w, 0)).toBeCloseTo(1);
    });
  });

  it('splits the final score between vibes and preferences', () => {
    expect(ENGINE_CONFIG.vibeWeight + ENGINE_CONFIG.preferenceWeight).toBeCloseTo(1);
  });
});
