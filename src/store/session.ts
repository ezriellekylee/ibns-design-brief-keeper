import { create } from "zustand";
import type { StaffRole } from "@/auth/rbac";
import type { Lang } from "@/types";
import { opts, persist } from "./persist";

interface SessionState {
  customerId: string | null; staffRole: StaffRole | null; liveChatId: string | null;
  signInCustomer: (id: string) => void; signOutCustomer: () => void;
  signInStaff: (r: StaffRole) => void; signOutStaff: () => void;
  setLiveChatId: (id: string | null) => void;
}
export const useSession = create<SessionState>()(
  persist(
    (set) => ({
      customerId: null, staffRole: null, liveChatId: null,
      signInCustomer: (customerId) => set({ customerId }), signOutCustomer: () => set({ customerId: null }),
      signInStaff: (staffRole) => set({ staffRole }), signOutStaff: () => set({ staffRole: null }),
      setLiveChatId: (liveChatId) => set({ liveChatId }),
    }),
    opts("session"),
  ),
);

interface LocaleState { lang: Lang; setLang: (l: Lang) => void }
/** Persisted under the exact key "ibns.lang" (design.md §A.3). */
export const useLocale = create<LocaleState>()((set) => ({
  lang: "ar",
  setLang: (lang) => { try { localStorage.setItem("ibns.lang", lang); } catch { /* storage unavailable */ } set({ lang }); },
}));
