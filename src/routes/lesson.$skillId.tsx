import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LessonPlayer } from "@/components/lesson-player";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { getSkill } from "@/lib/content";
import {
  MIX_SKILL,
  REVIEW_SKILL,
  pickLesson,
  pickMix,
  pickReview,
} from "@/lib/content/pick";
import type { Exercise, Skill } from "@/lib/content/types";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/lesson/$skillId")({
  component: LessonPage,
});

function LessonPage() {
  const { skillId } = Route.useParams();
  const [bundle, setBundle] = useState<{ skill: Skill; exercises: Exercise[] } | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    setBundle(null);
    setMissing(false);
    const seen = useProgress.getState().seen;
    const missed = useProgress.getState().missed;
    const crowns = useProgress.getState().crowns[skillId] ?? 0;
    const seed = (Date.now() % 1_000_000_003) + crowns * 9973 + skillId.length * 13;

    if (skillId === "mix") {
      setBundle({ skill: MIX_SKILL, exercises: pickMix(seen, seed) });
      return;
    }
    if (skillId === "review") {
      const qs = pickReview(missed, seed);
      if (!qs.length) {
        setBundle({ skill: MIX_SKILL, exercises: pickMix(seen, seed + 7) });
        return;
      }
      setBundle({ skill: REVIEW_SKILL, exercises: qs });
      return;
    }

    const found = getSkill(skillId);
    if (!found) {
      setMissing(true);
      return;
    }
    setBundle({
      skill: found.skill,
      exercises: pickLesson(skillId, seen, seed),
    });
  }, [skillId]);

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

  return <LessonPlayer skill={bundle.skill} exercises={bundle.exercises} />;
}
