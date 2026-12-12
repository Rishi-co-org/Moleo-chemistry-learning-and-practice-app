import { createStore, del, get, set } from "idb-keyval";
import { create } from "zustand";
import { inferSkillFromId } from "./adaptive/classify";
import { gradeSrsCard } from "./adaptive/srs";
import type { Exercise, NoteBlock } from "./content/types";

export type AttemptRecord = {
  exerciseId: string;
  skillId: string;
  conceptTag?: string;
  kind?: Exercise["kind"];
  correct: boolean;
  timeMs: number;
  hintUsed?: boolean;
  timestamp: number;
};

export type SrsCard = {
  id: string;
  skillId: string;
  concept?: string;
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: number;
  lastTimeMs: number;
  lastReviewedAt?: number;
};

export type ActiveSession = {
  skillId: string;
  skillTitle: string;
  exercises: Exercise[];
  index: number;
  correctN: number;
  startedAt: number;
  updatedAt: number;
};

export type BookmarkItem = {
  id: string;
  skillId: string;
  skillTitle: string;
  label: string;
  kind: NoteBlock["kind"] | "bite";
  savedAt: number;
};

export type PersonalNote = {
  skillId: string;
  text: string;
  updatedAt: number;
};

export type RichUserData = {
  attemptHistory: AttemptRecord[];
  srsMemory: Record<string, SrsCard>;
  activeSession: ActiveSession | null;
  bookmarks: BookmarkItem[];
  personalNotes: Record<string, PersonalNote>;
};

const EMPTY_DATA: RichUserData = {
  attemptHistory: [],
  srsMemory: {},
  activeSession: null,
  bookmarks: [],
  personalNotes: {},
};

const DB_KEY = "moleo-rich-v1";
const MAX_ATTEMPTS = 2000;
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const idbStore = typeof window !== "undefined" ? createStore("moleo-db", "user-data") : undefined;

let persistRequested = false;

export async function requestPersistentStorage() {
  if (persistRequested || typeof navigator === "undefined") return;
  persistRequested = true;
  try {
    await navigator.storage?.persist?.();
  } catch {
    // Ignore if browser restricts storage persistence API
  }
}

async function readDb(): Promise<RichUserData> {
  if (!idbStore) return EMPTY_DATA;
  try {
    const raw = await get<Partial<RichUserData>>(DB_KEY, idbStore);
    if (!raw) return EMPTY_DATA;
    const session =
      raw.activeSession && Date.now() - raw.activeSession.updatedAt < SESSION_TTL_MS
        ? raw.activeSession
        : null;
    return {
      attemptHistory: Array.isArray(raw.attemptHistory) ? raw.attemptHistory : [],
      srsMemory: raw.srsMemory ?? {},
      activeSession: session,
      bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks : [],
      personalNotes: raw.personalNotes ?? {},
    };
  } catch {
    return EMPTY_DATA;
  }
}

async function writeDb(data: RichUserData): Promise<void> {
  if (!idbStore) return;
  try {
    await set(DB_KEY, data, idbStore);
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export type HistoryState = RichUserData & {
  loaded: boolean;
  hydrate: () => Promise<void>;
  addAttempt: (attempt: AttemptRecord) => void;
  setActiveSession: (session: ActiveSession | null) => void;
  toggleBookmark: (item: Omit<BookmarkItem, "savedAt">) => void;
  savePersonalNote: (skillId: string, text: string) => void;
  replaceAll: (data: RichUserData) => void;
  clearAll: () => void;
};

let hydratePromise: Promise<void> | null = null;

export const useHistory = create<HistoryState>((setState, getState) => ({
  ...EMPTY_DATA,
  loaded: false,
  hydrate: async () => {
    if (getState().loaded) return;
    if (!hydratePromise) {
      hydratePromise = readDb().then((data) => {
        setState({ ...data, loaded: true });
      });
    }
    await hydratePromise;
  },
  addAttempt: (attempt) => {
    const prev = getState();
    const nextHistory = [...prev.attemptHistory, attempt].slice(-MAX_ATTEMPTS);
    const resolvedSkillId =
      attempt.skillId === "mix" || attempt.skillId === "review" || attempt.skillId === "srs"
        ? inferSkillFromId(attempt.exerciseId)
        : attempt.skillId;
    const nextCard = gradeSrsCard(prev.srsMemory[attempt.exerciseId], {
      id: attempt.exerciseId,
      skillId: resolvedSkillId,
      concept: attempt.conceptTag,
      correct: attempt.correct,
      hintUsed: attempt.hintUsed,
      timeMs: attempt.timeMs,
      now: attempt.timestamp,
    });
    const nextSrs = { ...prev.srsMemory, [attempt.exerciseId]: nextCard };
    const next: RichUserData = {
      attemptHistory: nextHistory,
      srsMemory: nextSrs,
      activeSession: prev.activeSession,
      bookmarks: prev.bookmarks,
      personalNotes: prev.personalNotes,
    };
    setState({ attemptHistory: nextHistory, srsMemory: nextSrs });
    void requestPersistentStorage();
    void writeDb(next);
  },
  setActiveSession: (session) => {
    const prev = getState();
    const next: RichUserData = {
      attemptHistory: prev.attemptHistory,
      srsMemory: prev.srsMemory,
      activeSession: session,
      bookmarks: prev.bookmarks,
      personalNotes: prev.personalNotes,
    };
    setState({ activeSession: session });
    void writeDb(next);
  },
  toggleBookmark: (item) => {
    const prev = getState();
    const exists = prev.bookmarks.some((b) => b.id === item.id);
    const bookmarks = exists
      ? prev.bookmarks.filter((b) => b.id !== item.id)
      : [{ ...item, savedAt: Date.now() }, ...prev.bookmarks].slice(0, 120);
    const next: RichUserData = {
      attemptHistory: prev.attemptHistory,
      srsMemory: prev.srsMemory,
      activeSession: prev.activeSession,
      bookmarks,
      personalNotes: prev.personalNotes,
    };
    setState({ bookmarks });
    void writeDb(next);
  },
  savePersonalNote: (skillId, text) => {
    const prev = getState();
    const personalNotes = { ...prev.personalNotes };
    if (text.trim()) {
      personalNotes[skillId] = { skillId, text, updatedAt: Date.now() };
    } else {
      delete personalNotes[skillId];
    }
    const next: RichUserData = {
      attemptHistory: prev.attemptHistory,
      srsMemory: prev.srsMemory,
      activeSession: prev.activeSession,
      bookmarks: prev.bookmarks,
      personalNotes,
    };
    setState({ personalNotes });
    void writeDb(next);
  },
  replaceAll: (data) => {
    setState({ ...data, loaded: true });
    void writeDb(data);
  },
  clearAll: () => {
    setState({ ...EMPTY_DATA, loaded: true });
    if (idbStore) void del(DB_KEY, idbStore).catch(() => {});
  },
}));
