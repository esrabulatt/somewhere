/**
 * The server address without a closing slash. Released builds accept only https, because
 * passwords travel over it; development also accepts a local http server.
 */
export function parseApiUrl(value: unknown, isDevelopment: boolean): string | undefined {
  const url = (typeof value === 'string' ? value : '').trim().replace(/\/+$/, '');
  const isAllowed = url.startsWith('https://') || (isDevelopment && url.startsWith('http://'));
  return isAllowed ? url : undefined;
}
