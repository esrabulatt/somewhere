/** Short, because the phone has something to show when no answer comes. */
const TIMEOUT_MS = 6_000;

/**
 * Sends one request to the backend and returns its JSON, or `null` when there is no such
 * record. With a `body` it is a POST. Any other refusal, and no answer in time, rejects.
 */
export async function fetchJson(url: string, body?: unknown): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
      },
      ...(body !== undefined && { method: 'POST', body: JSON.stringify(body) }),
      signal: controller.signal,
    });
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error(`The server answered ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
