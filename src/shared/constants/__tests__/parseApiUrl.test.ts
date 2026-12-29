import { parseApiUrl } from '../parseApiUrl';

describe('parseApiUrl', () => {
  it('drops spaces and closing slashes', () => {
    expect(parseApiUrl(' https://api.example.com/v1// ', false)).toBe('https://api.example.com/v1');
  });

  it('allows plain http in development only', () => {
    expect(parseApiUrl('http://localhost:3000', true)).toBe('http://localhost:3000');
    expect(parseApiUrl('http://api.example.com', false)).toBeUndefined();
  });

  it.each([undefined, '', 'api.example.com'])('treats %p as no address', (value) => {
    expect(parseApiUrl(value, true)).toBeUndefined();
  });
});
