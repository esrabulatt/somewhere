import type { ConfirmOptions } from './confirm';

/** React Native's `Alert` does nothing on the web, so the browser asks instead. */
export function confirmDestructive({ title, message, onConfirm }: ConfirmOptions): void {
  if (window.confirm(`${title}\n\n${message}`)) {
    onConfirm();
  }
}
