import { z } from 'zod';

type Member = { account: { id: string; name: string; email: string }; password: string };

export type SentRequest = {
  path: string;
  headers: Headers;
  credentials: RequestInit['credentials'];
  body: Record<string, unknown>;
};

const bodySchema = z.record(z.string(), z.unknown());

function answer(status: number, body?: unknown): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), { status });
}

/** Answers `fetch` in tests the way docs/API_SOZLESMESI_UYELIK.md asks the real server to. */
export function createFakeAuthServer() {
  const members = new Map<string, Member>();
  const refreshTokens = new Map<string, Member>();
  const accessTokens = new Map<string, Member>();
  const requests: SentRequest[] = [];
  let count = 0;
  let isOnline = true;
  let expiresInSeconds = 900;

  const openSession = (status: number, member: Member) => {
    count += 1;
    refreshTokens.set(`refresh-${count}`, member);
    accessTokens.set(`Bearer access-${count}`, member);
    return answer(status, {
      account: member.account,
      accessToken: `access-${count}`,
      refreshToken: `refresh-${count}`,
      expiresInSeconds,
    });
  };

  const addMember = (name: string, email: string, password: string): Member => {
    const member = { account: { id: `usr_${members.size + 1}`, name, email }, password };
    members.set(email.toLowerCase(), member);
    return member;
  };

  const handle = ({ path, headers, body }: SentRequest): Response => {
    const text = (key: string) => {
      const value = body[key];
      return typeof value === 'string' ? value : '';
    };
    const member = members.get(text('email').toLowerCase());
    const refreshToken = text('refreshToken');
    switch (path) {
      case '/auth/sign-up':
        return member === undefined
          ? openSession(201, addMember(text('name'), text('email'), text('password')))
          : answer(409, { code: 'email-taken' });
      case '/auth/sign-in':
        return member?.password === text('password')
          ? openSession(200, member)
          : answer(401, { code: 'invalid-credentials' });
      case '/auth/refresh': {
        const owner = refreshTokens.get(refreshToken);
        refreshTokens.delete(refreshToken);
        return owner === undefined
          ? answer(401, { code: 'session-expired' })
          : openSession(200, owner);
      }
      case '/auth/sign-out':
        refreshTokens.delete(refreshToken);
        return answer(204);
      case '/auth/password-reset':
        return answer(202);
      case '/me': {
        const owner = accessTokens.get(headers.get('Authorization') ?? '');
        if (owner === undefined) {
          return answer(401, { code: 'session-expired' });
        }
        members.delete(owner.account.email.toLowerCase());
        return answer(204);
      }
      default:
        return answer(404);
    }
  };

  const fetchMock = jest.fn((url: string, init: RequestInit = {}): Promise<Response> => {
    const request = {
      path: new URL(url).pathname,
      headers: new Headers(init.headers),
      credentials: init.credentials,
      body: typeof init.body === 'string' ? bodySchema.parse(JSON.parse(init.body)) : {},
    };
    requests.push(request);
    return isOnline ? Promise.resolve(handle(request)) : Promise.reject(new TypeError('offline'));
  });

  return {
    fetch: fetchMock,
    requests,
    addMember,
    setOnline: (value: boolean) => {
      isOnline = value;
    },
    setExpiresInSeconds: (value: number) => {
      expiresInSeconds = value;
    },
    endAccessTokens: () => accessTokens.clear(),
    endRefreshTokens: () => refreshTokens.clear(),
  };
}
