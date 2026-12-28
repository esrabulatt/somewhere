import { create } from 'zustand';

/** The signed-in member, as the server describes them. */
export type Account = { id: string; name: string; email: string };

type AccountState = {
  /** null = using the app without an account, which is always allowed. */
  account: Account | null;
  setAccount: (account: Account | null) => void;
};

/** Who is signed in. Memory only until there is a server to keep a session with. */
export const useAccountStore = create<AccountState>()((set) => ({
  account: null,
  setAccount: (account) => set({ account }),
}));
