import { catalogSkill } from "@/lib/content/catalog";
import type { ExerciseKind } from "@/lib/content/types";
import type { AttemptRecord, SrsCard } from "@/lib/history";
import { conceptLabel, inferSkillFromId } from "./classify";

export type WeakConcept = {
  concept: string;
  label: string;
  skillId: string;
  skillTitle: string;
  attempts: number;
  misses: number;
  accuracy: number;
  avgTimeMs: number;
  weaknessScore: number;
};

export type KindStat = {
  kind: ExerciseKind;
  label: string;
  attempts: number;
  accuracy: number;
};

export type DiagnosticsReport = {
  totalAttempts: number;
  overallAccuracy: number;
  avgTimeMs: number;
  weakConcepts: WeakConcept[];
  kindStats: KindStat[];
};

const KIND_LABELS: Record<ExerciseKind, string> = {
  concept: "Concepts",
  numerical: "Numericals",
  mechanism: "Mechanisms & order",
  test: "Distinction tests",
};

export function analyzeWeakSpots(
  attemptHistory: AttemptRecord[],
  srsMemory: Record<string, SrsCard>,
): DiagnosticsReport {
  if (attemptHistory.length === 0) {
    return {
      totalAttempts: 0,
      overallAccuracy: 0,
      avgTimeMs: 0,
      weakConcepts: [],
      kindStats: [],
    };
  }

  let totalCorrect = 0;
  let totalTime = 0;
  const byConcept = new Map<
    string,
    { skillId: string; attempts: number; misses: number; timeSum: number }
  >();
  const byKind = new Map<ExerciseKind, { attempts: number; correct: number }>();

  for (const att of attemptHistory) {
    if (att.correct) totalCorrect += 1;
    totalTime += att.timeMs;

    const resolvedSkill =
      att.skillId === "mix" || att.skillId === "review" || att.skillId === "srs"
        ? inferSkillFromId(att.exerciseId)
        : att.skillId;
    const concept = att.conceptTag || srsMemory[att.exerciseId]?.concept || resolvedSkill;
    const cur = byConcept.get(concept) ?? {
      skillId: resolvedSkill,
      attempts: 0,
      misses: 0,
      timeSum: 0,
    };
    cur.attempts += 1;
    if (!att.correct) cur.misses += 1;
    cur.timeSum += att.timeMs;
    byConcept.set(concept, cur);

    if (att.kind) {
      const k = byKind.get(att.kind) ?? { attempts: 0, correct: 0 };
      k.attempts += 1;
      if (att.correct) k.correct += 1;
      byKind.set(att.kind, k);
    }
  }

  const weakConcepts: WeakConcept[] = [];
  for (const [concept, data] of byConcept.entries()) {
    if (data.misses === 0 && data.attempts < 2) continue;
    const accuracy = Math.round(((data.attempts - data.misses) / data.attempts) * 100);
    if (data.misses === 0 && accuracy >= 85) continue;
    const avgTimeMs = Math.round(data.timeSum / data.attempts);
    const weaknessScore = (100 - accuracy) + Math.min(30, data.misses * 8);
    weakConcepts.push({
      concept,
      label: conceptLabel(concept),
      skillId: data.skillId,
      skillTitle: catalogSkill(data.skillId)?.skill.title ?? data.skillId,
      attempts: data.attempts,
      misses: data.misses,
      accuracy,
      avgTimeMs,
      weaknessScore,
    });
  }

  weakConcepts.sort((a, b) => b.weaknessScore - a.weaknessScore);

  const kindStats: KindStat[] = [];
  for (const [kind, data] of byKind.entries()) {
    kindStats.push({
      kind,
      label: KIND_LABELS[kind],
      attempts: data.attempts,
      accuracy: Math.round((data.correct / data.attempts) * 100),
    });
  }
  kindStats.sort((a, b) => a.accuracy - b.accuracy);

  return {
    totalAttempts: attemptHistory.length,
    overallAccuracy: Math.round((totalCorrect / attemptHistory.length) * 100),
    avgTimeMs: Math.round(totalTime / attemptHistory.length),
    weakConcepts: weakConcepts.slice(0, 3),
    kindStats,
  };
}
