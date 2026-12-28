import { confirmDestructive } from '../confirm.web';

const OPTIONS = {
  title: 'Sil?',
  message: 'Geri alınamaz.',
  confirmLabel: 'Sil',
  cancelLabel: 'Vazgeç',
};

afterEach(() => {
  Reflect.deleteProperty(window, 'confirm');
});

it.each([
  [true, 1],
  [false, 0],
])('runs the action only when the browser answers %s', (answer, calls) => {
  const confirm = jest.fn(() => answer);
  Object.defineProperty(window, 'confirm', { value: confirm, configurable: true });
  const onConfirm = jest.fn();
  confirmDestructive({ ...OPTIONS, onConfirm });
  expect(confirm).toHaveBeenCalledWith('Sil?\n\nGeri alınamaz.');
  expect(onConfirm).toHaveBeenCalledTimes(calls);
});
