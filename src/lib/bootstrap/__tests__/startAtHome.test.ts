const replaceState = jest.fn();

/** Loads the page the way the browser says it was opened. */
function openPage(type: string) {
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { performance: { getEntriesByType: () => [{ type }] }, history: { replaceState } },
  });
  jest.isolateModules(() => {
    jest.requireActual('../startAtHome.web');
  });
}

const original = Object.getOwnPropertyDescriptor(globalThis, 'window');

beforeEach(() => replaceState.mockClear());
afterAll(() => {
  if (original !== undefined) {
    Object.defineProperty(globalThis, 'window', original);
  }
});

describe('startAtHome', () => {
  it('goes to the home screen when the page is reloaded', () => {
    openPage('reload');
    expect(replaceState).toHaveBeenCalledWith(null, '', '/');
  });

  it.each(['navigate', 'back_forward'])('keeps the address on %s', (type) => {
    openPage(type);
    expect(replaceState).not.toHaveBeenCalled();
  });
});
