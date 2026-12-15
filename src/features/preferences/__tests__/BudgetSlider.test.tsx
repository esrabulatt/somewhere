import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithProviders } from '@/test';

import { BudgetSlider } from '../components/BudgetSlider';

async function renderSlider(value: number | undefined) {
  const onChange = jest.fn();
  const view = await renderWithProviders(
    <BudgetSlider
      value={value}
      onChange={onChange}
      accessibilityLabel="Budget slider"
      accessibilityValueText="value"
      testID="slider"
    />,
  );
  const step = async (actionName: 'increment' | 'decrement') =>
    fireEvent(screen.getByTestId('slider'), 'accessibilityAction', { nativeEvent: { actionName } });
  return { onChange, step, unmount: view.unmount };
}

describe('BudgetSlider', () => {
  it('is an adjustable control with a spoken value', async () => {
    await renderSlider(20000);
    const slider = screen.getByRole('adjustable', { name: 'Budget slider' });
    expect(slider).toHaveAccessibilityValue({ text: 'value' });
  });

  it.each([
    ['steps up by 2.500', 20000, 'increment', 22500],
    ['steps down by 2.500', 20000, 'decrement', 17500],
    ['reaches "no limit" at the top', 97500, 'increment', undefined],
    ['steps down from "no limit"', undefined, 'decrement', 97500],
    ['stops at the lowest budget', 5000, 'decrement', 5000],
    ['treats a typed amount above the range as the top', 250000, 'increment', undefined],
  ] as const)('%s', async (_name, value, action, expected) => {
    const slider = await renderSlider(value);
    await slider.step(action);
    expect(slider.onChange).toHaveBeenLastCalledWith(expected);
  });
});
