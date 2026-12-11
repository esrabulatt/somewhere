import { logger } from '@/shared/utils';

describe('logger', () => {
  it('forwards warnings and errors to the console in development', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    logger.warn('w', 1);
    logger.error('e', 2);
    expect(warn).toHaveBeenCalledWith('w', 1);
    expect(error).toHaveBeenCalledWith('e', 2);
    warn.mockRestore();
    error.mockRestore();
  });
});
