import { DRILL_LEN, LESSON_LEN } from "./catalog";
import { EXTRA_A } from "./extra-a";
import { EXTRA_B } from "./extra-b";
import { EXTRA_C } from "./extra-c";
import { generateMix, generateQuestions } from "./generate";
import { getExercise, getSkill, rememberExercise, UNITS } from "./index";
import type { Exercise, Skill } from "./types";

function mulberry(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleSeeded<T>(items: T[], seed: number): T[] {
  const a = [...items];
  const r = mulberry(seed || 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

const EXTRAS: Record<string, Exercise[]> = {};
for (const src of [EXTRA_A, EXTRA_B, EXTRA_C]) {
  for (const [id, list] of Object.entries(src)) {
    EXTRAS[id] = EXTRAS[id] ? [...EXTRAS[id]!, ...list] : list;
  }
}

let poolCache: Map<string, Exercise[]> | null = null;
let allStaticCache: Exercise[] | null = null;

function staticPool(skillId: string): Exercise[] {
  if (!poolCache) {
    poolCache = new Map();
    for (const unit of UNITS) {
      for (const skill of unit.skills) {
        poolCache.set(skill.id, [...skill.exercises, ...(EXTRAS[skill.id] ?? [])]);
      }
    }
  }
  return poolCache.get(skillId) ?? [];
}

function allStatic(): Exercise[] {
  if (allStaticCache) return allStaticCache;
  const out: Exercise[] = [];
  for (const unit of UNITS) {
    for (const skill of unit.skills) out.push(...staticPool(skill.id));
  }
  allStaticCache = out;
  return out;
}

function unique(list: Exercise[]): Exercise[] {
  const seenId = new Set<string>();
  const seenPrompt = new Set<string>();
  const out: Exercise[] = [];
  for (const q of list) {
    const p = (q.prompt ?? "").trim();
    if (seenId.has(q.id) || (p && seenPrompt.has(p))) continue;
    seenId.add(q.id);
    if (p) seenPrompt.add(p);
    out.push(q);
  }
  return out;
}

function takeUnseen(pool: Exercise[], seen: string[], seed: number, count: number): Exercise[] {
  const seenSet = new Set(seen);
  const fresh = pool.filter((q) => !seenSet.has(q.id));
  const used = pool.filter((q) => seenSet.has(q.id));
  const ordered = [...shuffleSeeded(fresh, seed), ...shuffleSeeded(used, seed + 17)];
  return ordered.slice(0, Math.max(count, 0));
}

function attach(skillId: string, list: Exercise[]) {
  const found = getSkill(skillId);
  if (!found) return list;
  for (const q of list) rememberExercise(q, found.skill, found.unit);
  return list;
}

export function poolSize(skillId: string): number {
  return staticPool(skillId).length;
}

export function pickLesson(skillId: string, seen: string[], seed: number, count = LESSON_LEN): Exercise[] {
  const staticQs = staticPool(skillId);
  const generated = generateQuestions(skillId, Math.max(count * 3, 12), seed ^ 0x9e3779b9);
  const pool = unique([...staticQs, ...generated]);
  const picked = takeUnseen(pool, seen, seed, count);
  return attach(skillId, picked);
}

export function pickMix(seen: string[], seed: number, count = DRILL_LEN): Exercise[] {
  const generated = generateMix(count * 2, seed);
  const pool = unique([...allStatic(), ...generated]);
  const picked = takeUnseen(pool, seen, seed, count);
  for (const q of picked) {
    const hit = getExercise(q.id);
    if (hit) rememberExercise(q, hit.skill, hit.unit);
    else {
      const fallback = UNITS[0]!.skills[0]!;
      rememberExercise(q, fallback, UNITS[0]!);
    }
  }
  return picked;
}

export function pickReview(
  missedIds: string[],
  seed: number,
  count = DRILL_LEN,
  missedBank: Record<string, Exercise> = {},
): Exercise[] {
  const found: Exercise[] = [];
  const seenPrompt = new Set<string>();
  for (const id of missedIds) {
    const exercise = getExercise(id)?.exercise ?? missedBank[id];
    if (!exercise) continue;
    const prompt = (exercise.prompt ?? "").trim();
    if (prompt && seenPrompt.has(prompt)) continue;
    if (prompt) seenPrompt.add(prompt);
    found.push(exercise);
  }
  if (found.length >= 3) return shuffleSeeded(found, seed).slice(0, count);
  const extra = pickMix([], seed + 99, count);
  return unique([...shuffleSeeded(found, seed), ...extra]).slice(0, count);
}

export const MIX_SKILL: Skill = {
  id: "mix",
  title: "Mixed drill",
  subtitle: "Questions from across the book",
  notes: [],
  exercises: [],
};

export const REVIEW_SKILL: Skill = {
  id: "review",
  title: "Missed questions",
  subtitle: "The ones that bit you",
  notes: [],
  exercises: [],
};

export { LESSON_LEN, DRILL_LEN };
