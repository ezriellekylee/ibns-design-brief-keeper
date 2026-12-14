import { create } from "zustand";
import type { ActivityEvent } from "@/types";
import { opts, persist, uid } from "./persist";

const COOKIE = "ibns_rv";
export function readRvCookie(): string[] {
  if (typeof document === "undefined") return [];
  const m = document.cookie.match(/(?:^|; )ibns_rv=([^;]*)/);
  return m?.[1] ? decodeURIComponent(m[1]).split(",").filter(Boolean) : [];
}
export function writeRvCookie(ids: string[]) {
  document.cookie = `${COOKIE}=${encodeURIComponent(ids.join(","))}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
}

interface ActivityState {
  events: ActivityEvent[]; guestRv: string[];
  log: (e: Omit<ActivityEvent, "id" | "at">) => void;
  setGuestRv: (ids: string[]) => void;
  reset: () => void;
}
export const useActivity = create<ActivityState>()(
  persist(
    (set) => ({
      events: [], guestRv: [],
      log: (e) => set((s) => ({ events: [{ ...e, id: uid("e"), at: new Date().toISOString() }, ...s.events].slice(0, 500) })),
      setGuestRv: (ids) => { writeRvCookie(ids); set({ guestRv: ids }); },
      reset: () => set({ events: [] }),
    }),
    opts("activity", { version: 1, /* v1: events referred to sample products */ partialize: (s) => ({ events: s.events }) as ActivityState }),
  ),
);
