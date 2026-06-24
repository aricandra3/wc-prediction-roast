import { MemWal } from "@mysten-incubation/memwal";

let _memwal: MemWal | null = null;

export function getMemWal(): MemWal {
  if (_memwal) return _memwal;
  _memwal = MemWal.create({
    key: process.env.MEMWAL_DELEGATE_KEY!,
    accountId: process.env.MEMWAL_ACCOUNT_ID!,
    serverUrl: "https://relayer.memory.walrus.xyz",
    namespace: "wc-predictions",
  });
  return _memwal;
}
