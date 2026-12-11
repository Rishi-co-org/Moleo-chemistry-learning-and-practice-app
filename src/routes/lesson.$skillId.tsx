import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LessonPlayer, type ChallengerInfo } from "@/components/lesson-player";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import {
  buildAdaptiveLesson,
  pickDueSrs,
  SRS_SKILL,
} from "@/lib/adaptive/session";
import { getExercise, getSkill } from "@/lib/content";
import {
  DRILL_LEN,
  LESSON_LEN,
  MIX_SKILL,
  REVIEW_SKILL,
  pickLesson,
  pickMix,
  pickReview,
} from "@/lib/content/pick";
import type { Exercise, Skill } from "@/lib/content/types";
import { type ActiveSession, useHistory } from "@/lib/history";
import { useProgress } from "@/lib/store";

function parseChallenger(raw: unknown): ChallengerInfo | undefined {
  if (typeof raw !== "string" || !raw) return undefined;
  const parts = raw.split(":");
  if (parts.length !== 3) return undefined;
  const name = decodeURIComponent(parts[0] ?? "").trim();
  const score = Number(parts[1]);
  const total = Number(parts[2]);
  if (!name || !Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return undefined;
  return { name, score, total };
}

export const Route = createFileRoute("/lesson/$skillId")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { resume?: number; concept?: string; seed?: number; vs?: string } => {
    const rawSeed = Number(search.seed);
    return {
      resume: Number(search.resume) === 1 ? 1 : undefined,
      concept: typeof search.concept === "string" && search.concept ? search.concept : undefined,
      seed: Number.isInteger(rawSeed) && rawSeed > 0 ? rawSeed : undefined,
      vs: typeof search.vs === "string" && search.vs ? search.vs : undefined,
    };
  },
  component: LessonPage,
});

function buildFreshBundle(
  skillId: string,
  focusConcept?: string,
  fixedSeed?: number,
): { skill: Skill; exercises: Exercise[]; seed: number } | null {
  const state = useProgress.getState();
  const history = useHistory.getState();
  const seen = state.seen;
  const missed = state.missed;
  const missedBank = state.missedBank;
  const crowns = state.crowns[skillId] ?? 0;
  const seed = fixedSeed ?? (Date.now() % 1_000_000_003) + crowns * 9973 + skillId.length * 13;

  if (skillId === "mix") {
    return { skill: MIX_SKILL, exercises: pickMix(fixedSeed ? [] : seen, seed), seed };
  }
  if (skillId === "srs") {
    return {
      skill: SRS_SKILL,
      exercises: pickDueSrs(history.srsMemory, missedBank, seed, DRILL_LEN),
      seed,
    };
  }
  if (skillId === "review") {
    const validIds = new Set(missed.filter((id) => Boolean(getExercise(id))));
    state.pruneMissed(validIds);
    const qs = pickReview(missed, seed, DRILL_LEN, missedBank);
    if (!qs.length) {
      return { skill: MIX_SKILL, exercises: pickMix(seen, seed + 7), seed: seed + 7 };
    }
    return { skill: REVIEW_SKILL, exercises: qs, seed };
  }

  const found = getSkill(skillId);
  if (!found) return null;
  if (fixedSeed !== undefined) {
    return {
      skill: found.skill,
      exercises: pickLesson(skillId, [], fixedSeed, LESSON_LEN),
      seed: fixedSeed,
    };
  }
  return {
    skill: found.skill,
    exercises: buildAdaptiveLesson(
      skillId,
      seen,
      history.srsMemory,
      seed,
      LESSON_LEN,
      focusConcept,
    ),
    seed,
  };
}

function resolveSkillMeta(skillId: string): Skill | undefined {
  if (skillId === "mix") return MIX_SKILL;
  if (skillId === "review") return REVIEW_SKILL;
  if (skillId === "srs") return SRS_SKILL;
  return getSkill(skillId)?.skill;
}

function LessonPage() {
  const { skillId } = Route.useParams();
  const { resume, concept, seed: urlSeed, vs } = Route.useSearch();
  const challenger = parseChallenger(vs);
  const [bundle, setBundle] = useState<{
    skill: Skill;
    exercises: Exercise[];
    seed?: number;
    initialIndex?: number;
    initialCorrect?: number;
    startedAt?: number;
  } | null>(null);
  const [pendingResume, setPendingResume] = useState<ActiveSession | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;
    setBundle(null);
    setPendingResume(null);
    setMissing(false);

    void useHistory.getState().hydrate().then(() => {
      if (!active) return;
      const saved = useHistory.getState().activeSession;
      const canResume = Boolean(
        !concept &&
          urlSeed === undefined &&
          saved &&
          saved.skillId === skillId &&
          saved.index > 0 &&
          saved.index < saved.exercises.length,
      );

      if (canResume && saved) {
        const skillObj = resolveSkillMeta(skillId);
        if (skillObj) {
          if (resume === 1) {
            setBundle({
              skill: skillObj,
              exercises: saved.exercises,
              initialIndex: saved.index,
              initialCorrect: saved.correctN,
              startedAt: saved.startedAt,
            });
            return;
          }
          setPendingResume(saved);
          return;
        }
      }

      const fresh = buildFreshBundle(skillId, concept, urlSeed);
      if (!fresh) {
        setMissing(true);
        return;
      }
      setBundle(fresh);
    });

    return () => {
      active = false;
    };
  }, [concept, resume, skillId, urlSeed]);

  if (missing) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        <Mascot face="think" />
        <h1 className="mt-4 text-2xl font-black">Skill not found</h1>
        <Button asChild className="mt-6 uppercase">
          <Link to="/">Back to path</Link>
        </Button>
      </div>
    );
  }

  if (pendingResume) {
    const skillObj = resolveSkillMeta(skillId);
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 text-center">
        <Mascot size={120} face="idle" wiggle />
        <h1 className="mt-4 text-2xl font-black text-ink">Pick up where you left off?</h1>
        <p className="mt-2 font-bold text-muted">
          You're at question {pendingResume.index + 1} of {pendingResume.exercises.length} in{" "}
          {pendingResume.skillTitle}.
        </p>
        <Button
          className="mt-6 w-full uppercase"
          onClick={() => {
            if (!skillObj) return;
            setBundle({
              skill: skillObj,
              exercises: pendingResume.exercises,
              initialIndex: pendingResume.index,
              initialCorrect: pendingResume.correctN,
              startedAt: pendingResume.startedAt,
            });
            setPendingResume(null);
          }}
        >
          Resume lesson
        </Button>
        <Button
          variant="secondary"
          className="mt-3 w-full uppercase"
          onClick={() => {
            useHistory.getState().setActiveSession(null);
            setPendingResume(null);
            const fresh = buildFreshBundle(skillId, concept, urlSeed);
            if (fresh) setBundle(fresh);
            else setMissing(true);
          }}
        >
          Start fresh set
        </Button>
      </div>
    );
  }

  if (!bundle || bundle.exercises.length === 0) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-paper">
        <Mascot size={96} face="idle" wiggle />
        <p className="mt-3 text-sm font-extrabold tracking-wide text-muted uppercase">
          Shuffling a fresh set
        </p>
      </div>
    );
  }

  return (
    <LessonPlayer
      skill={bundle.skill}
      exercises={bundle.exercises}
      seed={bundle.seed}
      challenger={challenger}
      isChallengeMode={urlSeed !== undefined}
      initialIndex={bundle.initialIndex}
      initialCorrect={bundle.initialCorrect}
      startedAt={bundle.startedAt}
    />
  );
}
