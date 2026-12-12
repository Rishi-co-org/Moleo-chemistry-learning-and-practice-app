import { createFileRoute, Link } from "@tanstack/react-router";
import confetti from "canvas-confetti";
import { ArrowLeft, Flame, Timer, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChemText } from "@/components/chem-text";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { getSkill } from "@/lib/content";
import { EXTRA_A } from "@/lib/content/extra-a";
import { EXTRA_B } from "@/lib/content/extra-b";
import { EXTRA_C } from "@/lib/content/extra-c";
import type { McqExercise, TapExercise } from "@/lib/content/types";
import { playCombo, playComplete, playWrong } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { shuffle } from "@/lib/utils";

export const Route = createFileRoute("/blitz")({ component: BlitzPage });

const BLITZ_SKILLS = [
  "u6-sn",
  "u7-class",
  "u7-rxn",
  "u7-ethers",
  "u8-add",
  "u8-acids",
  "u9-basic",
  "u9-prep",
  "u9-diazo",
  "u10-carbs",
];

type BlitzQ = McqExercise | TapExercise;

function buildBlitzDeck(): BlitzQ[] {
  const pool: BlitzQ[] = [];
  for (const sid of BLITZ_SKILLS) {
    const sk = getSkill(sid)?.skill;
    const extras = [
      ...(EXTRA_A[sid] ?? []),
      ...(EXTRA_B[sid] ?? []),
      ...(EXTRA_C[sid] ?? []),
    ];
    for (const ex of [...(sk?.exercises ?? []), ...extras]) {
      if (ex.type === "mcq" || ex.type === "tap") {
        pool.push(ex);
      }
    }
  }
  return shuffle(pool);
}

const DURATION_SEC = 60;

function BlitzPage() {
  const mute = useProgress((s) => s.mute);
  const bestBlitz = useProgress((s) => s.bestBlitzScore);
  const award = useProgress((s) => s.award);
  const tickStreak = useProgress((s) => s.tickStreak);
  const setBestBlitzScore = useProgress((s) => s.setBestBlitzScore);

  const [phase, setPhase] = useState<"ready" | "play" | "done">("ready");
  const [deck, setDeck] = useState<BlitzQ[]>([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DURATION_SEC);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [flash, setFlash] = useState<"right" | "wrong" | null>(null);
  const finishedRef = useRef(false);

  const q = deck[idx % Math.max(1, deck.length)];
  const options = useMemo(() => {
    if (!q) return [];
    return shuffle(q.options.map((text, index) => ({ text, index })));
  }, [q, idx]);

  function startBlitz() {
    finishedRef.current = false;
    setDeck(buildBlitzDeck());
    setIdx(0);
    setTimeLeft(DURATION_SEC);
    setScore(0);
    setCombo(0);
    setCorrect(0);
    setAnswered(0);
    setFlash(null);
    setPhase("play");
  }

  useEffect(() => {
    if (phase !== "play") return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "play" || timeLeft > 0 || finishedRef.current) return;
    finishedRef.current = true;
    const earnedXp = Math.min(40, Math.max(5, Math.round(score / 12)));
    const earnedGems = Math.max(2, Math.floor(correct / 3));
    award(earnedXp, earnedGems);
    tickStreak();
    if (score > bestBlitz) {
      setBestBlitzScore(score);
      if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        void confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      }
    }
    playComplete(mute);
    setPhase("done");
  }, [award, bestBlitz, correct, mute, phase, score, setBestBlitzScore, tickStreak, timeLeft]);

  function pickOption(optIndex: number) {
    if (phase !== "play" || !q || flash !== null) return;
    const ok = optIndex === q.answer;
    setAnswered((a) => a + 1);
    if (ok) {
      const nextCombo = combo + 1;
      const mult = nextCombo >= 6 ? 3 : nextCombo >= 3 ? 2 : 1;
      setCombo(nextCombo);
      setCorrect((c) => c + 1);
      setScore((s) => s + 10 * mult);
      setFlash("right");
      playCombo(mute, nextCombo);
    } else {
      setCombo(0);
      setFlash("wrong");
      playWrong(mute);
    }
    setTimeout(() => {
      setFlash(null);
      setIdx((i) => i + 1);
    }, 220);
  }

  if (phase === "ready") {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 py-10 text-center">
        <Mascot size={120} face="wow" wiggle />
        <p className="mt-4 inline-flex items-center gap-1 rounded-full bg-gold/25 px-3 py-1 text-xs font-extrabold text-streak uppercase">
          <Zap className="size-3.5" /> 60-Second Reaction Blitz
        </p>
        <h1 className="mt-2 text-3xl font-black text-ink">Organic Speed Round</h1>
        <p className="mt-2 font-bold text-muted">
          1-tap rapid fire on distinction tests, reagents, and name reactions. Build combos for 2×
          and 3× points!
        </p>
        {bestBlitz > 0 && (
          <p className="mt-3 text-sm font-black text-sky">Personal best: {bestBlitz} pts</p>
        )}
        <Button className="mt-6 w-full uppercase" onClick={startBlitz}>
          Start 60s Blitz
        </Button>
        <Button variant="secondary" className="mt-3 w-full uppercase" asChild>
          <Link to="/practice">
            <ArrowLeft className="size-4" /> Back to practice
          </Link>
        </Button>
      </div>
    );
  }

  if (phase === "done") {
    const earnedXp = Math.min(40, Math.max(5, Math.round(score / 12)));
    const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 py-10 text-center">
        <Mascot size={130} face="cheer" wiggle />
        <h1 className="mt-3 text-3xl font-black text-duo">Time’s up!</h1>
        <p className="mt-1 font-bold text-muted">
          Score: <span className="text-ink">{score} pts</span> · +{earnedXp} XP earned
        </p>
        <div className="mt-6 grid w-full grid-cols-3 gap-3">
          <div className="rounded-[16px] border-2 border-gold bg-[#fff8e1] p-3 text-streak">
            <p className="text-[10px] font-extrabold uppercase">Score</p>
            <p className="text-xl font-black">{score}</p>
          </div>
          <div className="rounded-[16px] border-2 border-duo bg-duo-soft p-3 text-duo-press">
            <p className="text-[10px] font-extrabold uppercase">Accuracy</p>
            <p className="text-xl font-black">{acc}%</p>
          </div>
          <div className="rounded-[16px] border-2 border-sky bg-sky-soft p-3 text-sky">
            <p className="text-[10px] font-extrabold uppercase">Best</p>
            <p className="text-xl font-black">{Math.max(bestBlitz, score)}</p>
          </div>
        </div>
        <Button className="mt-8 w-full uppercase" onClick={startBlitz}>
          Play again
        </Button>
        <Button variant="secondary" className="mt-3 w-full uppercase" asChild>
          <Link to="/practice">Back to practice</Link>
        </Button>
      </div>
    );
  }

  const mult = combo >= 6 ? 3 : combo >= 3 ? 2 : 1;

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="mx-auto flex w-full max-w-[640px] items-center gap-3 px-4 pt-4 pb-2">
        <Link to="/practice" className="text-sm font-extrabold text-muted">
          Quit
        </Link>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-streak transition-[width] duration-300"
            style={{ width: `${Math.round((timeLeft / DURATION_SEC) * 100)}%` }}
          />
        </div>
        <span className="flex items-center gap-1 font-mono text-base font-black text-heart tabular-nums">
          <Timer className="size-4" /> {timeLeft}s
        </span>
      </header>

      <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col px-4 pt-3 pb-10">
        <div className="flex items-center justify-between text-xs font-extrabold uppercase">
          <span className="text-sky">{score} pts</span>
          <span className="inline-flex items-center gap-1 text-streak">
            <Flame className="size-3.5" /> {combo} streak ({mult}×)
          </span>
        </div>

        {q && (
          <div className="mt-4">
            <h2 className="text-2xl font-black text-ink">
              <ChemText text={q.prompt} />
            </h2>
            <div className="mt-6 flex flex-col gap-3">
              {options.map((opt) => {
                let variant: "option" | "optionGood" | "optionBad" = "option";
                if (flash && opt.index === q.answer) variant = "optionGood";
                else if (flash === "wrong") variant = "optionBad";
                return (
                  <Button
                    key={opt.text}
                    variant={variant}
                    size="option"
                    onClick={() => pickOption(opt.index)}
                  >
                    <ChemText text={opt.text} />
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
