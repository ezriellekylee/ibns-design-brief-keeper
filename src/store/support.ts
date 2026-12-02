import { create } from "zustand";
import { threads as seedThreads } from "@/data/support";
import type { ChatThread } from "@/types";
import { opts, persist } from "./persist";

interface SupportState {
  threads: ChatThread[];
  add: (t: ChatThread) => void;
  addMessage: (id: string, m: ChatThread["messages"][number]) => void;
  setStatus: (id: string, status: ChatThread["status"]) => void;
  reset: () => void;
}
export const useSupport = create<SupportState>()(
  persist(
    (set) => ({
      threads: structuredClone(seedThreads),
      add: (t) => set((s) => ({ threads: [t, ...s.threads] })),
      addMessage: (id, m) => set((s) => ({ threads: s.threads.map((t) => (t.id === id ? { ...t, messages: [...t.messages, m] } : t)) })),
      setStatus: (id, status) => set((s) => ({ threads: s.threads.map((t) => (t.id === id ? { ...t, status } : t)) })),
      reset: () => set({ threads: structuredClone(seedThreads) }),
    }),
    opts("support"),
  ),
);
