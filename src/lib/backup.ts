import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import { useHistory, type RichUserData } from "./history";
import { useProgress } from "./store";
import { localDateKey } from "./utils";

type ProgressSnapshot = {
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
  missedBank: ReturnType<typeof useProgress.getState>["missedBank"];
  seen: string[];
  seenComics?: string[];
  mute: boolean;
  cramMode: boolean;
  freeze: boolean;
  bestBlitzScore?: number;
};

export type MoleoBackup = {
  version: 1;
  exportedAt: number;
  progress: ProgressSnapshot;
  rich: RichUserData;
};

export function buildBackupPayload(): MoleoBackup {
  const s = useProgress.getState();
  const h = useHistory.getState();
  return {
    version: 1,
    exportedAt: Date.now(),
    progress: {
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
    },
    rich: {
      attemptHistory: h.attemptHistory,
      srsMemory: h.srsMemory,
      activeSession: h.activeSession,
      bookmarks: h.bookmarks,
      personalNotes: h.personalNotes,
    },
  };
}

export function validateBackup(raw: unknown): MoleoBackup | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Partial<MoleoBackup>;
  if (obj.version !== 1 || !obj.progress || typeof obj.progress !== "object") return null;
  if (typeof obj.progress.name !== "string" || typeof obj.progress.xp !== "number") return null;
  const rich: RichUserData = {
    attemptHistory: Array.isArray(obj.rich?.attemptHistory) ? obj.rich.attemptHistory : [],
    srsMemory: obj.rich?.srsMemory ?? {},
    activeSession: obj.rich?.activeSession ?? null,
    bookmarks: Array.isArray(obj.rich?.bookmarks) ? obj.rich.bookmarks : [],
    personalNotes: obj.rich?.personalNotes ?? {},
  };
  return {
    version: 1,
    exportedAt: typeof obj.exportedAt === "number" ? obj.exportedAt : Date.now(),
    progress: obj.progress,
    rich,
  };
}

export function applyBackup(backup: MoleoBackup) {
  useProgress.setState({
    ...backup.progress,
    seenComics: backup.progress.seenComics ?? [],
    bestBlitzScore: backup.progress.bestBlitzScore ?? 0,
    hydrated: true,
    onboarded: true,
  });
  useHistory.getState().replaceAll(backup.rich);
}

export function downloadBackupJson() {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `moleo-backup-${localDateKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function encodeSyncCode(): string {
  const payload = buildBackupPayload();
  // Omit activeSession & trim older attempts in sync codes to keep URLs compact
  const compact: MoleoBackup = {
    ...payload,
    rich: {
      ...payload.rich,
      activeSession: null,
      attemptHistory: payload.rich.attemptHistory.slice(-400),
    },
  };
  return compressToEncodedURIComponent(JSON.stringify(compact));
}

export function buildSyncUrl(): string {
  const code = encodeSyncCode();
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#/?restore=${code}`;
}

export function decodeSyncCode(input: string): MoleoBackup | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  let code = trimmed;
  const idx = trimmed.indexOf("restore=");
  if (idx !== -1) {
    code = trimmed.slice(idx + "restore=".length).split("&")[0] ?? "";
  }
  try {
    const json = decompressFromEncodedURIComponent(code);
    if (!json) return null;
    return validateBackup(JSON.parse(json));
  } catch {
    return null;
  }
}
