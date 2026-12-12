import { getExercise, getSkill, rememberExercise, UNITS } from "@/lib/content";
import { DRILL_LEN, LESSON_LEN } from "@/lib/content/catalog";
import { EXTRA_A } from "@/lib/content/extra-a";
import { EXTRA_B } from "@/lib/content/extra-b";
import { EXTRA_C } from "@/lib/content/extra-c";
import { generateQuestions } from "@/lib/content/generate";
import { pickMix } from "@/lib/content/pick";
import type { Exercise, Skill } from "@/lib/content/types";
import type { SrsCard } from "@/lib/history";
import { classifyExercise, inferSkillFromId } from "./classify";
import { getDueCards } from "./srs";

const EXTRAS: Record<string, Exercise[]> = {};
for (const src of [EXTRA_A, EXTRA_B, EXTRA_C]) {
  for (const [id, list] of Object.entries(src)) {
    EXTRAS[id] = EXTRAS[id] ? [...EXTRAS[id]!, ...list] : list;
  }
}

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

function enrich(exercise: Exercise, skillId?: string): Exercise {
  if (exercise.concept && exercise.tier && exercise.kind) return exercise;
  const profile = classifyExercise(exercise, skillId);
  return {
    ...exercise,
    concept: exercise.concept ?? profile.concept,
    tier: exercise.tier ?? profile.tier,
    kind: exercise.kind ?? profile.kind,
  };
}

function skillPool(skillId: string, seed: number, genCount = 30): Exercise[] {
  const found = getSkill(skillId);
  const base = found ? [...found.skill.exercises, ...(EXTRAS[skillId] ?? [])] : [];
  const generated = generateQuestions(skillId, genCount, seed ^ 0x9e3779b9);

  const seenId = new Set<string>();
  const seenPrompt = new Set<string>();
  const out: Exercise[] = [];
  for (const raw of [...base, ...generated]) {
    const q = enrich(raw, skillId);
    const p = (q.prompt ?? "").trim();
    if (seenId.has(q.id) || (p && seenPrompt.has(p))) continue;
    seenId.add(q.id);
    if (p) seenPrompt.add(p);
    if (found) rememberExercise(q, found.skill, found.unit);
    out.push(q);
  }
  return out;
}

export function buildAdaptiveLesson(
  skillId: string,
  seen: string[],
  srsMemory: Record<string, SrsCard>,
  seed: number,
  count = LESSON_LEN,
  focusConcept?: string,
): Exercise[] {
  const pool = skillPool(skillId, seed, Math.max(count * 3, 24));
  const seenSet = new Set(seen);
  const now = Date.now();

  const dueIds = new Set(
    getDueCards(srsMemory, now)
      .filter((c) => c.skillId === skillId)
      .map((c) => c.id),
  );

  const duePool = shuffleSeeded(
    pool.filter((q) => dueIds.has(q.id)),
    seed + 3,
  );
  const unseenPool = shuffleSeeded(
    pool.filter((q) => !dueIds.has(q.id) && !seenSet.has(q.id)),
    seed + 11,
  );
  const usedPool = shuffleSeeded(
    pool.filter((q) => !dueIds.has(q.id) && seenSet.has(q.id)),
    seed + 29,
  );

  let ordered: Exercise[];
  if (focusConcept) {
    const focused = [...duePool, ...unseenPool, ...usedPool].filter(
      (q) => q.concept === focusConcept,
    );
    const rest = [...duePool, ...unseenPool, ...usedPool].filter(
      (q) => q.concept !== focusConcept,
    );
    ordered = [...focused, ...rest];
  } else {
    // Gentle tier progression for unseen items: tier 1 -> 2 -> 3
    const byTier = [...unseenPool].sort((a, b) => (a.tier ?? 2) - (b.tier ?? 2));
    ordered = [...duePool, ...byTier, ...usedPool];
  }

  return ordered.slice(0, Math.max(count, 0));
}

export function pickDueSrs(
  srsMemory: Record<string, SrsCard>,
  missedBank: Record<string, Exercise>,
  seed: number,
  count = DRILL_LEN,
): Exercise[] {
  const due = getDueCards(srsMemory, Date.now());
  const out: Exercise[] = [];
  const seenPrompt = new Set<string>();

  for (const card of due) {
    const hit = getExercise(card.id)?.exercise ?? missedBank[card.id];
    if (!hit) continue;
    const q = enrich(hit, card.skillId);
    const p = (q.prompt ?? "").trim();
    if (p && seenPrompt.has(p)) continue;
    if (p) seenPrompt.add(p);
    out.push(q);
    if (out.length >= count) break;
  }

  if (out.length >= 3) return shuffleSeeded(out, seed);
  const mix = pickMix([], seed + 41, count).map((q) => enrich(q));
  const combined: Exercise[] = [...out];
  for (const q of mix) {
    const p = (q.prompt ?? "").trim();
    if (combined.some((e) => e.id === q.id || (p && (e.prompt ?? "").trim() === p))) continue;
    combined.push(q);
    if (combined.length >= count) break;
  }
  return combined;
}

export function pickRemedialQuestion(
  skillId: string,
  concept: string,
  excludeIds: Set<string>,
  excludePrompts: Set<string>,
  seed: number,
): Exercise | null {
  const resolvedSkill =
    skillId === "mix" || skillId === "review" || skillId === "srs"
      ? UNITS.find((u) => u.skills.some((s) => classifyExercise({ id: `${s.id}-x`, type: "tf", prompt: "", answer: true, explanation: "" }, s.id).concept === concept))
          ?.skills.find((s) => classifyExercise({ id: `${s.id}-x`, type: "tf", prompt: "", answer: true, explanation: "" }, s.id).concept === concept)?.id ??
        skillId
      : skillId;

  // Try fresh generated variations first so remedial items are genuinely new numbers/wording
  const generated = generateQuestions(resolvedSkill, 16, seed ^ 0x517cc1b7).map((q) =>
    enrich(q, resolvedSkill),
  );
  const pool = [...generated, ...skillPool(resolvedSkill, seed + 71, 16)];
  const candidates = pool.filter((q) => {
    if (excludeIds.has(q.id)) return false;
    const p = (q.prompt ?? "").trim();
    if (p && excludePrompts.has(p)) return false;
    return q.concept === concept || inferSkillFromId(q.id) === resolvedSkill;
  });

  const exact = candidates.find((q) => q.concept === concept);
  return exact ?? candidates[0] ?? null;
}

export function pickHarderReplacement(
  skillId: string,
  excludeIds: Set<string>,
  excludePrompts: Set<string>,
  seed: number,
): Exercise | null {
  if (skillId === "mix" || skillId === "review" || skillId === "srs") return null;
  const pool = skillPool(skillId, seed + 131, 20);
  const candidates = pool.filter((q) => {
    if (excludeIds.has(q.id)) return false;
    const p = (q.prompt ?? "").trim();
    if (p && excludePrompts.has(p)) return false;
    return (q.tier ?? 2) >= 3;
  });
  return candidates[0] ?? null;
}

export const SRS_SKILL: Skill = {
  id: "srs",
  title: "Spaced review",
  subtitle: "Due concepts scheduled for memory refresh",
  notes: [],
  exercises: [],
};
