import type { SrsCard } from "@/lib/history";

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_INTERVAL_DAYS = 120;

export function gradeSrsCard(
  prev: SrsCard | undefined,
  params: {
    id: string;
    skillId: string;
    concept?: string;
    correct: boolean;
    hintUsed?: boolean;
    timeMs: number;
    now?: number;
  },
): SrsCard {
  const now = params.now ?? Date.now();
  const prevEase = prev?.ease ?? 2.5;
  const prevReps = prev?.reps ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  let quality = 1;
  if (params.correct) {
    if (params.hintUsed || params.timeMs > 25000) quality = 3;
    else if (params.timeMs <= 8000) quality = 5;
    else quality = 4;
  }

  const ease = Math.max(
    1.3,
    Math.round((prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))) * 100) / 100,
  );

  if (quality < 3) {
    return {
      id: params.id,
      skillId: params.skillId,
      concept: params.concept ?? prev?.concept,
      intervalDays: 0,
      ease,
      reps: 0,
      dueAt: now,
      lastTimeMs: params.timeMs,
      lastReviewedAt: now,
    };
  }

  const intervalDays =
    prevReps === 0
      ? 1
      : prevReps === 1
        ? 4
        : Math.min(MAX_INTERVAL_DAYS, Math.max(2, Math.round(prevInterval * ease)));

  return {
    id: params.id,
    skillId: params.skillId,
    concept: params.concept ?? prev?.concept,
    intervalDays,
    ease,
    reps: prevReps + 1,
    dueAt: now + intervalDays * DAY_MS,
    lastTimeMs: params.timeMs,
    lastReviewedAt: now,
  };
}

export function getDueCards(srsMemory: Record<string, SrsCard>, now = Date.now()): SrsCard[] {
  return Object.values(srsMemory)
    .filter((card) => card.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt);
}

export function getDueCountBySkill(
  srsMemory: Record<string, SrsCard>,
  now = Date.now(),
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const card of Object.values(srsMemory)) {
    if (card.dueAt <= now && card.skillId) {
      counts[card.skillId] = (counts[card.skillId] ?? 0) + 1;
    }
  }
  return counts;
}

export function getTotalDueCount(srsMemory: Record<string, SrsCard>, now = Date.now()): number {
  let n = 0;
  for (const card of Object.values(srsMemory)) {
    if (card.dueAt <= now) n += 1;
  }
  return n;
}
