import { Alert } from 'react-native';

import { confirmDestructive } from '@/shared/utils';

import type { AlertButton } from 'react-native';

describe('confirmDestructive', () => {
  it('runs the action only from the destructive button', () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    const onConfirm = jest.fn();
    confirmDestructive({
      title: 'Sil?',
      message: 'Geri alınamaz.',
      confirmLabel: 'Sil',
      cancelLabel: 'Vazgeç',
      onConfirm,
    });
    const buttons: AlertButton[] = alert.mock.calls[0]?.[2] ?? [];
    expect(buttons.map((button) => button.style)).toEqual(['cancel', 'destructive']);
    expect(buttons[0]?.onPress).toBeUndefined();
    buttons[1]?.onPress?.();
    expect(onConfirm).toHaveBeenCalledTimes(1);
    alert.mockRestore();
  });
});
