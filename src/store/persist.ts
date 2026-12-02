import { createJSONStorage, persist, type PersistOptions } from "zustand/middleware";

/** All stores persist to localStorage and rehydrate after mount (see AGENTS.md). */
export const opts = <S>(name: string, extra?: Partial<PersistOptions<S>>): PersistOptions<S> => ({
  name: `ibns.${name}`,
  storage: createJSONStorage(() => localStorage),
  skipHydration: true,
  ...extra,
});
export { persist };
export const uid = (p: string) => `${p}${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
