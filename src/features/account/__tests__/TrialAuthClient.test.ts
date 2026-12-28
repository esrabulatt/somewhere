import { TrialAuthClient } from '../services/TrialAuthClient';

const MEMBER = { name: ' Deneme Gezgin ', email: ' Gezgin@Example.com ', password: 'deneme-123' };

describe('TrialAuthClient', () => {
  it('signs up once per address, whatever its case', async () => {
    const client = new TrialAuthClient();
    const account = await client.signUp(MEMBER);
    expect(account).toMatchObject({ name: 'Deneme Gezgin', email: 'gezgin@example.com' });
    await expect(client.signUp({ ...MEMBER, email: 'GEZGIN@example.com' })).rejects.toMatchObject({
      code: 'email-taken',
    });
  });

  it('signs in with the right password and never says what was wrong', async () => {
    const client = new TrialAuthClient();
    const account = await client.signUp(MEMBER);
    const { email, password } = MEMBER;
    await expect(client.signIn({ email, password })).resolves.toEqual(account);
    const refused = { code: 'invalid-credentials' };
    await expect(client.signIn({ email, password: 'baska' })).rejects.toMatchObject(refused);
    await expect(client.signIn({ email: 'yok@example.com', password })).rejects.toMatchObject(
      refused,
    );
  });

  it('forgets a deleted member', async () => {
    const client = new TrialAuthClient({ latencyMs: 1 });
    const { id } = await client.signUp(MEMBER);
    await client.deleteAccount('someone-else');
    await expect(client.signIn(MEMBER)).resolves.toMatchObject({ id });
    await client.deleteAccount(id);
    await expect(client.signIn(MEMBER)).rejects.toMatchObject({ code: 'invalid-credentials' });
  });
});
