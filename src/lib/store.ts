import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_HEARTS = 5;
const HEART_REGEN_MS = 12 * 60 * 1000;
const DEFAULT_GOAL = 20;

function todayKey(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export type ProgressState = {
  hydrated: boolean;
  name: string;
  onboarded: boolean;
  dailyGoal: number;
  xp: number;
  gems: number;
  hearts: number;
  heartsAt: number;
  streak: number;
  lastActiveDate: string;
  xpToday: number;
  xpTodayDate: string;
  weeklyXp: number;
  weekKey: string;
  crowns: Record<string, number>;
  missed: string[];
  seen: string[];
  mute: boolean;
  cramMode: boolean;
  freeze: boolean;
  setName: (name: string) => void;
  completeOnboarding: (name: string, goal: number) => void;
  regenHearts: () => void;
  spendHeart: () => boolean;
  refillHearts: () => void;
  award: (xp: number, gems: number) => void;
  addCrown: (skillId: string) => void;
  markMissed: (exerciseId: string, correct: boolean) => void;
  tickStreak: () => void;
  buy: (item: "hearts" | "freeze" | "double", cost: number) => boolean;
  toggleMute: () => void;
  toggleCram: () => void;
  reset: () => void;
};

function weekStamp() {
  const d = new Date();
  const onejan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - onejan.getTime()) / 86400000 + onejan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${week}`;
}

const initial = {
  hydrated: false,
  name: "Chemist",
  onboarded: false,
  dailyGoal: DEFAULT_GOAL,
  xp: 0,
  gems: 0,
  hearts: MAX_HEARTS,
  heartsAt: Date.now(),
  streak: 0,
  lastActiveDate: "",
  xpToday: 0,
  xpTodayDate: todayKey(),
  weeklyXp: 0,
  weekKey: weekStamp(),
  crowns: {} as Record<string, number>,
  missed: [] as string[],
  seen: [] as string[],
  mute: false,
  cramMode: true,
  freeze: false,
};

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,
      setName: (name) => set({ name }),
      completeOnboarding: (name, goal) =>
        set({ name: name.trim() || "Chemist", dailyGoal: goal, onboarded: true }),
      regenHearts: () => {
        const s = get();
        if (s.hearts >= MAX_HEARTS) return;
        const gained = Math.floor((Date.now() - s.heartsAt) / HEART_REGEN_MS);
        if (gained <= 0) return;
        const hearts = Math.min(MAX_HEARTS, s.hearts + gained);
        set({
          hearts,
          heartsAt: hearts === MAX_HEARTS ? Date.now() : s.heartsAt + gained * HEART_REGEN_MS,
        });
      },
      spendHeart: () => {
        const s = get();
        if (s.cramMode) return true;
        if (s.hearts <= 0) return false;
        set({
          hearts: s.hearts - 1,
          heartsAt: s.hearts === MAX_HEARTS ? Date.now() : s.heartsAt,
        });
        return true;
      },
      refillHearts: () => set({ hearts: MAX_HEARTS, heartsAt: Date.now() }),
      award: (xp, gems) => {
        const s = get();
        const today = todayKey();
        const wk = weekStamp();
        const xpToday = s.xpTodayDate === today ? s.xpToday + xp : xp;
        const weeklyXp = s.weekKey === wk ? s.weeklyXp + xp : xp;
        set({
          xp: s.xp + xp,
          gems: s.gems + gems,
          xpToday,
          xpTodayDate: today,
          weeklyXp,
          weekKey: wk,
        });
      },
      addCrown: (skillId) => {
        const s = get();
        const n = Math.min(5, (s.crowns[skillId] ?? 0) + 1);
        set({ crowns: { ...s.crowns, [skillId]: n } });
      },
      markMissed: (exerciseId, correct) => {
        const s = get();
        const seenSet = s.seen.includes(exerciseId) ? s.seen : [...s.seen, exerciseId];
        const seen = seenSet.length > 400 ? seenSet.slice(-400) : seenSet;
        let missed = s.missed.filter((id) => id !== exerciseId);
        if (!correct) missed = [...missed, exerciseId];
        if (missed.length > 80) missed = missed.slice(-80);
        set({ seen, missed });
      },
      tickStreak: () => {
        const s = get();
        const today = todayKey();
        if (s.lastActiveDate === today) return;
        if (s.lastActiveDate === yesterdayKey()) {
          set({ streak: s.streak + 1, lastActiveDate: today });
        } else if (s.freeze && s.lastActiveDate) {
          set({ freeze: false, lastActiveDate: today });
        } else {
          set({ streak: s.streak === 0 ? 1 : 1, lastActiveDate: today });
        }
      },
      buy: (item, cost) => {
        const s = get();
        if (s.gems < cost) return false;
        if (item === "hearts") set({ gems: s.gems - cost, hearts: MAX_HEARTS, heartsAt: Date.now() });
        if (item === "freeze") set({ gems: s.gems - cost, freeze: true });
        if (item === "double") set({ gems: s.gems - cost, cramMode: true });
        return true;
      },
      toggleMute: () => set({ mute: !get().mute }),
      toggleCram: () => set({ cramMode: !get().cramMode }),
      reset: () => set({ ...initial, hydrated: true, onboarded: true, name: get().name }),
    }),
    {
      name: "moleo-progress-v1",
      skipHydration: true,
      onRehydrateStorage: () => () => {
        useProgress.setState({ hydrated: true });
        useProgress.getState().regenHearts();
      },
      partialize: (s) => ({
        name: s.name,
        onboarded: s.onboarded,
        dailyGoal: s.dailyGoal,
        xp: s.xp,
        gems: s.gems,
        hearts: s.hearts,
        heartsAt: s.heartsAt,
        streak: s.streak,
        lastActiveDate: s.lastActiveDate,
        xpToday: s.xpToday,
        xpTodayDate: s.xpTodayDate,
        weeklyXp: s.weeklyXp,
        weekKey: s.weekKey,
        crowns: s.crowns,
        missed: s.missed,
        seen: s.seen,
        mute: s.mute,
        cramMode: s.cramMode,
        freeze: s.freeze,
      }),
    },
  ),
);

export const HEARTS_MAX = MAX_HEARTS;
export const HEART_REGEN_MIN = HEART_REGEN_MS / 60000;
