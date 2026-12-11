import { screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('announces its rounded value with a translated label', async () => {
    await renderWithProviders(<ProgressBar value={91.6} />);
    const bar = screen.getByRole('progressbar', { name: 'Yüzde 92' });
    expect(bar).toHaveAccessibilityValue({ min: 0, max: 100, now: 92 });
  });

  it('clamps out-of-range values and accepts a custom label and colour', async () => {
    await renderWithProviders(
      <ProgressBar
        value={140}
        isAnimated={false}
        color="#1D7A8C"
        accessibilityLabel="Deniz uyumu"
      />,
    );
    expect(screen.getByRole('progressbar', { name: 'Deniz uyumu' })).toHaveAccessibilityValue({
      now: 100,
    });
  });
});
