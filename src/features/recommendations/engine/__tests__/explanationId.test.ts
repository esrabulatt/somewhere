import { explanationId } from '@/features/recommendations';

describe('explanationId', () => {
  it('tells apart lines that share an i18n key', () => {
    const photography = explanationId({
      key: 'recommendations.why.strongVibe',
      params: { vibe: 'photography', score: 97 },
    });
    const romantic = explanationId({
      key: 'recommendations.why.strongVibe',
      params: { vibe: 'romantic', score: 92 },
    });
    expect(photography).not.toBe(romantic);
  });

  it('works for lines without params', () => {
    expect(explanationId({ key: 'recommendations.why.balancedMix', params: {} })).toBe(
      'recommendations.why.balancedMix',
    );
  });
});
