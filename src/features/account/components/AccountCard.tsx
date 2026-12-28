import { IS_ACCOUNTS_ENABLED } from '@/shared/constants';
import { useAccountStore } from '@/store';

import { GuestCard } from './GuestCard';
import { MemberCard } from './MemberCard';

/** The profile's membership block; absent while membership is switched off. */
export function AccountCard() {
  const account = useAccountStore((state) => state.account);
  if (!IS_ACCOUNTS_ENABLED) {
    return null;
  }
  return account === null ? <GuestCard /> : <MemberCard account={account} />;
}
