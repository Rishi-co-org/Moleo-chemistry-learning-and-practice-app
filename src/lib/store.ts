import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Exercise } from "./content/types";
import { requestPersistentStorage, useHistory } from "./history";
import { localDateKey } from "./utils";

const MAX_HEARTS = 5;
const HEART_REGEN_MS = 12 * 60 * 1000;
const DEFAULT_GOAL = 20;

function todayKey(d = new Date()) {
  return localDateKey(d);
}

function daysAgoKey(days: number) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return localDateKey(d);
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
  missedBank: Record<string, Exercise>;
  seen: string[];
  seenComics: string[];
  mute: boolean;
  cramMode: boolean;
  freeze: boolean;
  bestBlitzScore: number;
  setName: (name: string) => void;
  completeOnboarding: (name: string, goal: number, cramMode?: boolean) => void;
  regenHearts: () => void;
  spendHeart: () => boolean;
  refillHearts: () => void;
  award: (xp: number, gems: number) => void;
  setBestBlitzScore: (score: number) => void;
  addCrown: (skillId: string) => void;
  markComicSeen: (comicId: string) => void;
  markMissed: (exerciseId: string, correct: boolean, exercise?: Exercise) => void;
  pruneMissed: (validIds: Set<string>) => void;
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
  hydrated: true,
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
  missedBank: {} as Record<string, Exercise>,
  seen: [] as string[],
  seenComics: [] as string[],
  mute: false,
  cramMode: false,
  freeze: false,
  bestBlitzScore: 0,
};

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initial,
      setName: (name) => set({ name }),
      completeOnboarding: (name, goal, cramMode = false) => {
        void requestPersistentStorage();
        set({ name: name.trim() || "Chemist", dailyGoal: goal, cramMode, onboarded: true });
      },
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
      setBestBlitzScore: (score) => {
        if (score > get().bestBlitzScore) set({ bestBlitzScore: score });
      },
      addCrown: (skillId) => {
        const s = get();
        const n = Math.min(5, (s.crowns[skillId] ?? 0) + 1);
        set({ crowns: { ...s.crowns, [skillId]: n } });
      },
      markComicSeen: (comicId) => {
        const s = get();
        if (s.seenComics.includes(comicId)) return;
        set({ seenComics: [...s.seenComics, comicId] });
      },
      markMissed: (exerciseId, correct, exercise) => {
        const s = get();
        const seenSet = s.seen.includes(exerciseId) ? s.seen : [...s.seen, exerciseId];
        const seen = seenSet.length > 400 ? seenSet.slice(-400) : seenSet;
        let missed = s.missed.filter((id) => id !== exerciseId);
        const nextBank = { ...s.missedBank };
        if (correct) {
          delete nextBank[exerciseId];
        } else {
          missed = [...missed, exerciseId];
          if (exercise) nextBank[exerciseId] = exercise;
        }
        if (missed.length > 80) missed = missed.slice(-80);
        const keep = new Set(missed);
        for (const k of Object.keys(nextBank)) {
          if (!keep.has(k)) delete nextBank[k];
        }
        set({ seen, missed, missedBank: nextBank });
      },
      pruneMissed: (validIds) => {
        const s = get();
        const missed = s.missed.filter((id) => validIds.has(id) || Boolean(s.missedBank[id]));
        if (missed.length === s.missed.length) return;
        set({ missed });
      },
      tickStreak: () => {
        const s = get();
        const today = todayKey();
        if (s.lastActiveDate === today) return;
        if (s.lastActiveDate === daysAgoKey(1)) {
          set({ streak: s.streak + 1, lastActiveDate: today });
        } else if (s.freeze && s.lastActiveDate === daysAgoKey(2)) {
          set({ freeze: false, lastActiveDate: today });
        } else {
          set({ streak: 1, freeze: false, lastActiveDate: today });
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
      reset: () => {
        useHistory.getState().clearAll();
        set({ ...initial, hydrated: true, onboarded: true, name: get().name });
      },
    }),
    {
      name: "moleo-progress-v1",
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
        missedBank: s.missedBank,
        seen: s.seen,
        seenComics: s.seenComics,
        mute: s.mute,
        cramMode: s.cramMode,
        freeze: s.freeze,
        bestBlitzScore: s.bestBlitzScore,
      }),
    },
  ),
);

export const HEARTS_MAX = MAX_HEARTS;
export const HEART_REGEN_MIN = HEART_REGEN_MS / 60000;
