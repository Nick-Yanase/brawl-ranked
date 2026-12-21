import { create } from "zustand";

export type DraftGroup = "bans" | "enemies" | "allies";

/** Cada time bane 3 brawlers e escolhe 3 */
export const DRAFT_LIMITS: Record<DraftGroup, number> = { bans: 6, enemies: 3, allies: 3 };

type DraftLists = Record<DraftGroup, number[]>;

type DraftState = DraftLists & {
  /** Grupo que recebe o próximo toque na grade */
  active: DraftGroup;
  select: (group: DraftGroup) => void;
  pick: (group: DraftGroup, brawlerId: number) => void;
  remove: (group: DraftGroup, brawlerId: number) => void;
  reset: () => void;
};

const order: DraftGroup[] = ["bans", "enemies", "allies"];
const initial = { bans: [], enemies: [], allies: [], active: "bans" as const };

const isFull = (lists: DraftLists, group: DraftGroup) => lists[group].length >= DRAFT_LIMITS[group];

export const useDraftStore = create<DraftState>()((set) => ({
  ...initial,
  select: (active) => set({ active }),
  pick: (group, brawlerId) =>
    set((state) => {
      const taken = order.some((g) => state[g].includes(brawlerId));
      if (taken || isFull(state, group)) return state;
      const next = { ...state, [group]: [...state[group], brawlerId] };
      if (!isFull(next, next.active)) return next;
      return { ...next, active: order.find((g) => !isFull(next, g)) ?? next.active };
    }),
  remove: (group, brawlerId) =>
    set((state) => ({
      ...state,
      [group]: state[group].filter((id) => id !== brawlerId),
      active: group,
    })),
  reset: () => set(initial),
}));
