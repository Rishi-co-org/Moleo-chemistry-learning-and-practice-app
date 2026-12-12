import { Link, useNavigate } from "@tanstack/react-router";
import confetti from "canvas-confetti";
import { Calculator, Check, Lightbulb, Share2, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { classifyExercise, conceptLabel } from "@/lib/adaptive/classify";
import { type ExerciseHints, getExerciseHints } from "@/lib/adaptive/hints";
import { pickHarderReplacement, pickRemedialQuestion } from "@/lib/adaptive/session";
import { getBiteForSkill } from "@/lib/content/bites";
import { catalogSkill } from "@/lib/content/catalog";
import { type ComicStrip, getComicForSkill } from "@/lib/content/comics";
import type { Exercise, Skill } from "@/lib/content/types";
import { useHistory } from "@/lib/history";
import { playComplete, playCorrect, playWrong } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { answersMatch, localDateKey, shuffle } from "@/lib/utils";
import { BiteCard } from "./bite-card";
import { ChemText } from "./chem-text";
import { ChemTools } from "./chem-tools";
import { ComicStripCard } from "./comic-strip";
import { Mascot } from "./mascot";
import { Button } from "./ui/button";

function celebrate(kind: "combo" | "finish" | "goal") {
  if (typeof window === "undefined") return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (kind === "combo") {
    void confetti({ particleCount: 28, spread: 50, origin: { y: 0.7 } });
  } else if (kind === "goal") {
    void confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
  } else {
    void confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } });
  }
}

type Status = "idle" | "right" | "wrong";

export type ChallengerInfo = {
  name: string;
  score: number;
  total: number;
};

export function LessonPlayer({
  skill,
  exercises,
  seed,
  challenger,
  isChallengeMode = false,
  initialIndex = 0,
  initialCorrect = 0,
  startedAt,
}: {
  skill: Skill;
  exercises: Exercise[];
  seed?: number;
  challenger?: ChallengerInfo;
  isChallengeMode?: boolean;
  initialIndex?: number;
  initialCorrect?: number;
  startedAt?: number;
}) {
  const navigate = useNavigate();
  const userName = useProgress((s) => s.name);
  const mute = useProgress((s) => s.mute);
  const hearts = useProgress((s) => s.hearts);
  const cram = useProgress((s) => s.cramMode);
  const spendHeart = useProgress((s) => s.spendHeart);
  const award = useProgress((s) => s.award);
  const addCrown = useProgress((s) => s.addCrown);
  const markMissed = useProgress((s) => s.markMissed);
  const tickStreak = useProgress((s) => s.tickStreak);
  const dailyGoal = useProgress((s) => s.dailyGoal);
  const xpToday = useProgress((s) => s.xpToday);
  const xpTodayDate = useProgress((s) => s.xpTodayDate);
  const seenComics = useProgress((s) => s.seenComics);
  const markComicSeen = useProgress((s) => s.markComicSeen);
  const addAttempt = useHistory((s) => s.addAttempt);
  const setActiveSession = useHistory((s) => s.setActiveSession);

  const skillComic = useMemo(
    () => (catalogSkill(skill.id) ? getComicForSkill(skill.id) : undefined),
    [skill.id],
  );
  const introComic = skill.id === "u1-types" ? skillComic : undefined;
  const skillBite = useMemo(
    () => (catalogSkill(skill.id) ? getBiteForSkill(skill.id) : undefined),
    [skill.id],
  );

  const [queue, setQueue] = useState<Exercise[]>(exercises);
  const [i, setI] = useState(initialIndex);
  const [status, setStatus] = useState<Status>("idle");
  const [correctN, setCorrectN] = useState(initialCorrect);
  const [bonusXp, setBonusXp] = useState(initialCorrect * 2);
  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [pastedVal, setPastedVal] = useState<{ key: string; value: string } | null>(null);
  const [showIntroComic, setShowIntroComic] = useState(() =>
    Boolean(introComic && initialIndex === 0 && !seenComics.includes(introComic.id)),
  );
  const [unlockedComic, setUnlockedComic] = useState<ComicStrip | null>(null);
  const [done, setDone] = useState(false);
  const [out, setOut] = useState(false);
  const [challengeCopied, setChallengeCopied] = useState(false);
  const [remediatedIds, setRemediatedIds] = useState<Record<string, string>>({});
  const remediatedConceptsRef = useRef<Set<string>>(new Set());
  const fastStreakRef = useRef(0);
  const comboRef = useRef(0);
  const sessionStartRef = useRef(startedAt ?? Date.now());
  const qStartRef = useRef(Date.now());

  useEffect(() => {
    setActiveSession({
      skillId: skill.id,
      skillTitle: skill.title,
      exercises: queue,
      index: i,
      correctN,
      startedAt: sessionStartRef.current,
      updatedAt: Date.now(),
    });
  }, [correctN, i, queue, setActiveSession, skill.id, skill.title]);

  const q = queue[i]!;
  const total = queue.length;
  const pct = Math.round((i / total) * 100);
  const hints = useMemo(() => getExerciseHints(q, skill.id), [q, skill.id]);

  function finishLesson(finalXpEarned: number) {
    const xp = 10 + finalXpEarned;
    const gems = 4 + Math.floor(correctN / 2);
    const today = localDateKey();
    const prevTodayXp = xpTodayDate === today ? xpToday : 0;
    const crossedGoal = prevTodayXp < dailyGoal && prevTodayXp + xp >= dailyGoal;
    award(xp, gems);
    if (catalogSkill(skill.id)) addCrown(skill.id);
    if (skillComic && !useProgress.getState().seenComics.includes(skillComic.id)) {
      setUnlockedComic(skillComic);
      markComicSeen(skillComic.id);
    }
    tickStreak();
    setActiveSession(null);
    playComplete(mute);
    celebrate(crossedGoal ? "goal" : "finish");
    setDone(true);
  }

  function onCheck(ok: boolean) {
    if (status !== "idle") return;
    const timeMs = Math.max(0, Date.now() - qStartRef.current);
    const profile = classifyExercise(q, skill.id);
    const hintUsed = hintStage > 0;
    markMissed(q.id, ok, q);
    addAttempt({
      exerciseId: q.id,
      skillId: skill.id,
      conceptTag: profile.concept,
      kind: profile.kind,
      correct: ok,
      timeMs,
      hintUsed,
      timestamp: Date.now(),
    });

    if (ok) {
      playCorrect(mute);
      const nextCorrect = correctN + 1;
      const earned = hintUsed ? 1 : 2;
      setCorrectN(nextCorrect);
      setBonusXp((x) => x + earned);
      comboRef.current += 1;
      if (comboRef.current === 5) celebrate("combo");

      fastStreakRef.current = !hintUsed && timeMs <= 10000 ? fastStreakRef.current + 1 : 0;
      let nextQueue = queue;
      if (
        !isChallengeMode &&
        fastStreakRef.current >= 3 &&
        i + 1 < queue.length &&
        (queue[i + 1]!.tier ?? 2) === 1
      ) {
        const usedIds = new Set(queue.map((e) => e.id));
        const usedPrompts = new Set(queue.map((e) => (e.prompt ?? "").trim()).filter(Boolean));
        const harder = pickHarderReplacement(skill.id, usedIds, usedPrompts, Date.now() + i);
        if (harder) {
          nextQueue = [...queue];
          nextQueue[i + 1] = harder;
          setQueue(nextQueue);
          fastStreakRef.current = 0;
        }
      }

      setActiveSession({
        skillId: skill.id,
        skillTitle: skill.title,
        exercises: nextQueue,
        index: i,
        correctN: nextCorrect,
        startedAt: sessionStartRef.current,
        updatedAt: Date.now(),
      });
      setStatus("right");
    } else {
      playWrong(mute);
      fastStreakRef.current = 0;
      comboRef.current = 0;
      const okHeart = spendHeart();
      if (!okHeart && !cram) {
        setActiveSession(null);
        setOut(true);
        return;
      }

      if (
        !isChallengeMode &&
        remediatedConceptsRef.current.size < 2 &&
        !remediatedConceptsRef.current.has(profile.concept)
      ) {
        const usedIds = new Set(queue.map((e) => e.id));
        const usedPrompts = new Set(queue.map((e) => (e.prompt ?? "").trim()).filter(Boolean));
        const remedial = pickRemedialQuestion(
          skill.id,
          profile.concept,
          usedIds,
          usedPrompts,
          Date.now() + i * 31,
        );
        if (remedial) {
          remediatedConceptsRef.current.add(profile.concept);
          const insertAt = Math.min(queue.length, i + 3);
          const nextQueue = [...queue.slice(0, insertAt), remedial, ...queue.slice(insertAt)];
          setQueue(nextQueue);
          setRemediatedIds((prev) => ({
            ...prev,
            [remedial.id]: conceptLabel(profile.concept),
          }));
        }
      }

      setStatus("wrong");
    }
  }

  const onContinue = useCallback(() => {
    setStatus("idle");
    setHintStage(0);
    setPastedVal(null);
    qStartRef.current = Date.now();
    if (i + 1 >= total) {
      finishLesson(bonusXp);
      return;
    }
    const nextIndex = i + 1;
    setActiveSession({
      skillId: skill.id,
      skillTitle: skill.title,
      exercises: queue,
      index: nextIndex,
      correctN,
      startedAt: sessionStartRef.current,
      updatedAt: Date.now(),
    });
    setI(nextIndex);
  }, [bonusXp, correctN, i, queue, setActiveSession, skill.id, skill.title, total]);

  useEffect(() => {
    if (done || out || toolsOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const inInput = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (e.key === "Enter" && status !== "idle" && target?.tagName !== "TEXTAREA") {
        e.preventDefault();
        onContinue();
        return;
      }
      if (inInput) return;
      if ((e.key === "h" || e.key === "H") && status === "idle") {
        e.preventDefault();
        setHintStage((s) => (s === 0 ? 1 : 2));
      } else if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        setToolsOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [done, onContinue, out, status, toolsOpen]);

  if (showIntroComic && introComic) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-4 py-8">
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="text-sm font-extrabold text-muted"
          >
            ← Path
          </button>
          <span className="text-xs font-extrabold tracking-wide text-duo uppercase">
            Lesson 1 · {skill.title}
          </span>
        </div>
        <ComicStripCard strip={introComic} badge="First Lesson · Meet Moli" />
        <Button
          className="mt-6 w-full uppercase"
          onClick={() => {
            markComicSeen(introComic.id);
            setShowIntroComic(false);
            qStartRef.current = Date.now();
          }}
        >
          Start Question 1 →
        </Button>
      </div>
    );
  }

  if (out) {
    return (
      <Screen>
        <Mascot size={140} face="sad" />
        <h1 className="mt-4 text-2xl font-black">You ran out of hearts</h1>
        <p className="mt-2 font-bold text-muted">Refill in the shop, or turn on cram mode from Profile.</p>
        <Button className="mt-6 w-full uppercase" asChild>
          <Link to="/shop">Get hearts</Link>
        </Button>
        <Button variant="secondary" className="mt-3 w-full uppercase" onClick={() => navigate({ to: "/" })}>
          Back to path
        </Button>
      </Screen>
    );
  }

  if (done) {
    const xp = 10 + bonusXp;
    const acc = Math.round((correctN / total) * 100);
    const canShareChallenge = Boolean(seed && skill.id !== "review" && skill.id !== "srs");
    const beatChallenger =
      challenger && (correctN / total > challenger.score / challenger.total ? "win" : correctN / total === challenger.score / challenger.total ? "tie" : "lose");

    async function copyChallengeLink() {
      if (!seed) return;
      const base = `${window.location.origin}${window.location.pathname}`;
      const vsParam = `${encodeURIComponent(userName)}:${correctN}:${total}`;
      const url = `${base}#/lesson/${skill.id}?seed=${seed}&vs=${vsParam}`;
      try {
        await navigator.clipboard.writeText(url);
        setChallengeCopied(true);
        setTimeout(() => setChallengeCopied(false), 2500);
      } catch {
        window.prompt("Copy challenge link:", url);
      }
    }

    return (
      <Screen wide={Boolean(unlockedComic || skillBite)}>
        <Mascot size={130} face="cheer" wiggle />
        <h1 className="mt-3 text-3xl font-black text-duo">Lesson complete!</h1>
        <p className="mt-1 font-bold text-muted">{skill.title}</p>
        {challenger && (
          <div
            className={`mt-4 w-full max-w-md rounded-[16px] border-2 px-4 py-3 text-sm font-black ${
              beatChallenger === "win"
                ? "border-duo bg-duo-soft text-duo-press"
                : beatChallenger === "tie"
                  ? "border-gold bg-[#fff8e1] text-streak"
                  : "border-sky bg-sky-soft text-sky"
            }`}
          >
            {beatChallenger === "win"
              ? `You beat ${challenger.name}! (${correctN}/${total} vs ${challenger.score}/${challenger.total})`
              : beatChallenger === "tie"
                ? `Tied with ${challenger.name} at ${correctN}/${total}!`
                : `${challenger.name} scored ${challenger.score}/${challenger.total} — try a rematch!`}
          </div>
        )}
        <div className="mt-6 grid w-full max-w-md grid-cols-3 gap-3">
          <Stat label="XP" value={`+${xp}`} tone="gold" />
          <Stat label="Accuracy" value={`${acc}%`} tone="duo" />
          <Stat label="Correct" value={`${correctN}/${total}`} tone="sky" />
        </div>

        {unlockedComic && (
          <div className="mt-6 w-full text-left">
            <ComicStripCard strip={unlockedComic} badge="Comic Strip Unlocked!" />
          </div>
        )}

        {skillBite && (
          <div className="mt-4 w-full max-w-xl text-left">
            <BiteCard bite={skillBite} eyebrow="Real-World Bite Unlocked" compact />
          </div>
        )}

        <div className="mt-6 flex w-full max-w-md flex-col gap-3">
          <Button className="w-full uppercase" onClick={() => navigate({ to: "/" })}>
            Continue
          </Button>
          {canShareChallenge && (
            <Button
              variant="sky"
              className="w-full uppercase"
              onClick={copyChallengeLink}
            >
              {challengeCopied ? <Check className="size-4" /> : <Share2 className="size-4" />}
              {challengeCopied ? "Challenge link copied!" : "Challenge a friend"}
            </Button>
          )}
          {skill.notes.length > 0 ? (
            <Button
              variant="secondary"
              className="w-full uppercase"
              onClick={() => navigate({ to: "/notes/$skillId", params: { skillId: skill.id } })}
            >
              Review notes
            </Button>
          ) : null}
        </div>
      </Screen>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="flex items-center gap-3 px-3 pt-3 pb-2">
        <button
          onClick={() => navigate({ to: "/" })}
          className="flex size-10 items-center justify-center text-faint"
          aria-label="Close"
        >
          <X className="size-7" strokeWidth={3} />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-duo transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <button
          type="button"
          onClick={() => setToolsOpen(true)}
          className="flex size-9 items-center justify-center rounded-full border-2 border-line text-sky hover:bg-sky-soft/40"
          aria-label="Chemistry calculator and constants (C)"
          title="Calculator & constants (C)"
        >
          <Calculator className="size-4" />
        </button>
        <span className="flex items-center gap-1 pr-2 text-sm font-black text-heart">
          <svg width="18" height="16" viewBox="0 0 22 20" aria-hidden="true">
            <path
              d="M11 18.4s-7.6-4.7-9.4-9.2C.3 6.4 1.6 3 5.2 2.4c2.1-.3 3.9.8 4.8 2.4.9-1.6 2.7-2.7 4.8-2.4 3.6.6 4.9 4 3.6 6.8-1.8 4.5-9.4 9.2-9.4 9.2Z"
              fill="#FF4B4B"
            />
          </svg>
          {cram ? "∞" : hearts}
        </span>
      </header>

      <div className="mx-auto flex w-full max-w-[640px] flex-1 flex-col px-4 pt-4 pb-36">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
              {i + 1} / {total} · {skill.title}
            </p>
            {challenger && (
              <span className="rounded-full bg-gold/25 px-2.5 py-0.5 text-[11px] font-extrabold text-streak">
                vs {challenger.name} ({challenger.score}/{challenger.total})
              </span>
            )}
            {remediatedIds[q.id] && (
              <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-[11px] font-extrabold text-sky">
                Quick retry · {remediatedIds[q.id]}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {introComic && i === 0 && status === "idle" && (
              <button
                type="button"
                onClick={() => setShowIntroComic(true)}
                className="inline-flex items-center gap-1 rounded-full border-2 border-ink/20 bg-canvas px-2.5 py-1 text-[11px] font-extrabold text-ink uppercase hover:border-ink"
              >
                <Sparkles className="size-3 text-duo" /> Comic
              </button>
            )}
            {status === "idle" && (
              <button
                type="button"
                disabled={hintStage >= 2}
                onClick={() => setHintStage((s) => (s === 0 ? 1 : 2))}
                className="inline-flex items-center gap-1 rounded-full border-2 border-gold bg-[#fff8e1] px-2.5 py-1 text-[11px] font-extrabold text-streak uppercase disabled:opacity-50"
                title="Keyboard shortcut: H"
              >
                <Lightbulb className="size-3.5" />
                {hintStage === 0 ? "Hint (H)" : hintStage === 1 ? "Hint 2 (H)" : "2/2 hints"}
              </button>
            )}
          </div>
        </div>

        {hintStage > 0 && (
          <div className="mt-3 space-y-1.5 rounded-[16px] border-2 border-gold bg-[#fff8e1] px-3.5 py-2.5 text-sm font-semibold text-ink">
            <p>
              <span className="font-black text-streak uppercase">Hint 1: </span>
              <ChemText text={hints.stage1} />
            </p>
            {hintStage >= 2 && (
              <p>
                <span className="font-black text-streak uppercase">Hint 2: </span>
                <ChemText text={hints.stage2} />
              </p>
            )}
          </div>
        )}

        <Question
          key={q.id}
          exercise={q}
          status={status}
          hints={hints}
          hintStage={hintStage}
          pastedVal={pastedVal?.key === q.id ? pastedVal.value : undefined}
          onOpenCalc={() => setToolsOpen(true)}
          onCheck={onCheck}
        />
      </div>

      {status !== "idle" && (
        <div
          className={
            status === "right"
              ? "fixed right-0 bottom-0 left-0 border-t-2 border-duo bg-duo-soft px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
              : "fixed right-0 bottom-0 left-0 border-t-2 border-heart bg-heart-soft px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
          }
        >
          <div className="mx-auto flex w-full max-w-[640px] flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <Mascot size={56} face={status === "right" ? "cheer" : "sad"} />
              <div>
                <p className={`text-xl font-black ${status === "right" ? "text-duo-press" : "text-heart"}`}>
                  {status === "right" ? "Correct!" : "Not quite"}
                </p>
                <p className="text-sm font-semibold text-ink">
                  <ChemText text={q.explanation} />
                </p>
              </div>
            </div>
            <Button
              variant={status === "right" ? "primary" : "danger"}
              className="w-full uppercase sm:w-auto sm:min-w-[180px]"
              onClick={onContinue}
            >
              Continue (Enter)
            </Button>
          </div>
        </div>
      )}

      <ChemTools
        open={toolsOpen}
        onClose={() => setToolsOpen(false)}
        onUseAnswer={
          q.type === "numeric" && status === "idle"
            ? (val) => setPastedVal({ key: q.id, value: val })
            : undefined
        }
      />
    </div>
  );
}

function Screen({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto flex min-h-dvh w-full flex-col items-center justify-center px-6 py-10 text-center ${
        wide ? "max-w-2xl" : "max-w-md"
      }`}
    >
      {children}
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "gold" | "duo" | "sky" }) {
  const cls =
    tone === "gold"
      ? "border-gold bg-[#fff8e1] text-streak"
      : tone === "duo"
        ? "border-duo bg-duo-soft text-duo-press"
        : "border-sky bg-sky-soft text-sky";
  return (
    <div className={`rounded-[16px] border-2 p-3 ${cls}`}>
      <p className="text-[10px] font-extrabold tracking-wide uppercase">{label}</p>
      <p className="text-xl font-black">{value}</p>
    </div>
  );
}

function Question({
  exercise,
  status,
  hints,
  hintStage,
  pastedVal,
  onOpenCalc,
  onCheck,
}: {
  exercise: Exercise;
  status: Status;
  hints: ExerciseHints;
  hintStage: 0 | 1 | 2;
  pastedVal?: string;
  onOpenCalc: () => void;
  onCheck: (ok: boolean) => void;
}) {
  switch (exercise.type) {
    case "mcq":
    case "tap":
      return (
        <ChoiceQ
          exercise={exercise}
          status={status}
          eliminated={hintStage >= 2 ? hints.eliminatedIndices : undefined}
          onCheck={onCheck}
        />
      );
    case "tf":
      return <TfQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "match":
      return (
        <MatchQ
          exercise={exercise}
          status={status}
          revealedPair={hintStage >= 2 ? hints.revealedPair : undefined}
          onCheck={onCheck}
        />
      );
    case "fill":
    case "numeric":
      return (
        <TypeQ
          exercise={exercise}
          status={status}
          revealedPrefix={hintStage >= 2 ? hints.revealedPrefix : undefined}
          pastedVal={pastedVal}
          onOpenCalc={onOpenCalc}
          onCheck={onCheck}
        />
      );
    case "order":
      return (
        <OrderQ
          exercise={exercise}
          status={status}
          revealedFirst={hintStage >= 2 ? hints.revealedFirstOrder : undefined}
          onCheck={onCheck}
        />
      );
    case "cft":
      return <CftQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "balance":
      return <BalanceQ exercise={exercise} status={status} onCheck={onCheck} />;
  }
}

function ChoiceQ({
  exercise,
  status,
  eliminated,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "mcq" | "tap" }>;
  status: Status;
  eliminated?: number[];
  onCheck: (ok: boolean) => void;
}) {
  const options = useMemo(
    () => shuffle(exercise.options.map((text, index) => ({ text, index }))),
    [exercise.id],
  );
  const [sel, setSel] = useState<number | null>(null);
  const elimSet = useMemo(() => new Set(eliminated ?? []), [eliminated]);

  useEffect(() => {
    if (sel !== null && elimSet.has(sel)) setSel(null);
  }, [elimSet, sel]);

  useEffect(() => {
    if (status !== "idle") return;
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const n = Number(e.key);
      if (n >= 1 && n <= options.length) {
        const picked = options[n - 1];
        if (picked && !elimSet.has(picked.index)) {
          e.preventDefault();
          setSel(picked.index);
        }
      } else if (e.key === "Enter" && sel !== null) {
        e.preventDefault();
        onCheck(sel === exercise.answer);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [elimSet, exercise.answer, onCheck, options, sel, status]);

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">
        <ChemText text={exercise.prompt} />
      </h2>
      <div className="mt-6 flex flex-col gap-3">
        {options.map((opt, pos) => {
          const isEliminated = status === "idle" && elimSet.has(opt.index);
          let variant: "option" | "optionOn" | "optionGood" | "optionBad" = "option";
          if (status !== "idle") {
            if (opt.index === exercise.answer) variant = "optionGood";
            else if (sel === opt.index) variant = "optionBad";
          } else if (sel === opt.index) variant = "optionOn";
          return (
            <Button
              key={opt.text}
              variant={variant}
              size="option"
              disabled={status !== "idle" || isEliminated}
              className={isEliminated ? "line-through opacity-35" : undefined}
              onClick={() => setSel(opt.index)}
            >
              <span className="hidden size-6 shrink-0 items-center justify-center rounded-md border border-line text-xs font-extrabold text-muted sm:inline-flex">
                {pos + 1}
              </span>
              <span className="flex-1">
                <ChemText text={opt.text} />
              </span>
            </Button>
          );
        })}
      </div>
      {status === "idle" && (
        <Footer disabled={sel === null} onClick={() => sel !== null && onCheck(sel === exercise.answer)} />
      )}
    </div>
  );
}

function TfQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "tf" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  const [sel, setSel] = useState<boolean | null>(null);

  useEffect(() => {
    if (status !== "idle") return;
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "1") {
        e.preventDefault();
        setSel(true);
      } else if (e.key === "2") {
        e.preventDefault();
        setSel(false);
      } else if (e.key === "Enter" && sel !== null) {
        e.preventDefault();
        onCheck(sel === exercise.answer);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exercise.answer, onCheck, sel, status]);

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">
        <ChemText text={exercise.prompt} />
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-3">
        {[true, false].map((v, idx) => {
          const label = v ? "True" : "False";
          let variant: "option" | "optionOn" | "optionGood" | "optionBad" = "option";
          if (status !== "idle") {
            if (v === exercise.answer) variant = "optionGood";
            else if (sel === v) variant = "optionBad";
          } else if (sel === v) variant = "optionOn";
          return (
            <Button
              key={label}
              variant={variant}
              size="option"
              className="h-24 justify-center text-xl"
              disabled={status !== "idle"}
              onClick={() => setSel(v)}
            >
              <span className="hidden text-xs font-extrabold text-muted sm:inline">({idx + 1})</span>
              {label}
            </Button>
          );
        })}
      </div>
      {status === "idle" && (
        <Footer disabled={sel === null} onClick={() => sel !== null && onCheck(sel === exercise.answer)} />
      )}
    </div>
  );
}

function TypeQ({
  exercise,
  status,
  revealedPrefix,
  pastedVal,
  onOpenCalc,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "fill" | "numeric" }>;
  status: Status;
  revealedPrefix?: string;
  pastedVal?: string;
  onOpenCalc: () => void;
  onCheck: (ok: boolean) => void;
}) {
  const [val, setVal] = useState("");

  useEffect(() => {
    if (pastedVal !== undefined) setVal(pastedVal);
  }, [pastedVal]);

  function ok() {
    if (exercise.type === "numeric") {
      const n = Number(val.replace(/,/g, ""));
      const tol = exercise.tolerance ?? 0;
      return Number.isFinite(n) && Math.abs(n - exercise.answer) <= tol;
    }
    return answersMatch(val, exercise.answer, exercise.accepted);
  }
  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">
        <ChemText text={exercise.prompt} />
      </h2>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        disabled={status !== "idle"}
        className="mt-8 h-14 w-full rounded-[16px] border-2 border-line px-4 text-lg font-extrabold outline-none focus:border-sky"
        placeholder={
          exercise.type === "numeric"
            ? "Type a number"
            : revealedPrefix
              ? `Hint: ${revealedPrefix}`
              : "Type your answer"
        }
        inputMode={exercise.type === "numeric" ? "decimal" : "text"}
        onKeyDown={(e) => {
          if (e.key === "Enter" && val.trim() && status === "idle") {
            e.preventDefault();
            onCheck(ok());
          }
        }}
        autoFocus
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        {exercise.type === "numeric" && exercise.unit ? (
          <p className="text-sm font-bold text-muted">Unit: {exercise.unit}</p>
        ) : (
          <span />
        )}
        {exercise.type === "numeric" && status === "idle" && (
          <button
            type="button"
            onClick={onOpenCalc}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-extrabold text-sky hover:bg-sky-soft/40"
          >
            <Calculator className="size-3.5" /> Open calculator (C)
          </button>
        )}
      </div>
      {status === "idle" && <Footer disabled={!val.trim()} onClick={() => onCheck(ok())} />}
    </div>
  );
}

function MatchQ({
  exercise,
  status,
  revealedPair,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "match" }>;
  status: Status;
  revealedPair?: { left: string; right: string };
  onCheck: (ok: boolean) => void;
}) {
  const left = useMemo(() => shuffle(exercise.pairs.map((p) => p.left)), [exercise.id]);
  const right = useMemo(() => shuffle(exercise.pairs.map((p) => p.right)), [exercise.id]);
  const map = useMemo(() => {
    const m = new Map<string, string>();
    for (const p of exercise.pairs) m.set(p.left, p.right);
    return m;
  }, [exercise.id]);
  const [selL, setSelL] = useState<string | null>(null);
  const [selR, setSelR] = useState<string | null>(null);
  const [paired, setPaired] = useState<Record<string, string>>({});
  const [mistakes, setMistakes] = useState(0);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (!revealedPair) return;
    setPaired((p) => (p[revealedPair.left] ? p : { ...p, [revealedPair.left]: revealedPair.right }));
  }, [revealedPair]);

  function pickL(v: string) {
    if (paired[v] || status !== "idle") return;
    if (selR) tryPair(v, selR);
    else setSelL(v);
  }
  function pickR(v: string) {
    if (Object.values(paired).includes(v) || status !== "idle") return;
    if (selL) tryPair(selL, v);
    else setSelR(v);
  }
  function tryPair(l: string, r: string) {
    if (map.get(l) === r) {
      setPaired((p) => ({ ...p, [l]: r }));
      setSelL(null);
      setSelR(null);
    } else {
      setMistakes((m) => m + 1);
      setFlash(true);
      setTimeout(() => {
        setFlash(false);
        setSelL(null);
        setSelR(null);
      }, 280);
    }
  }
  const complete = Object.keys(paired).length === exercise.pairs.length;

  useEffect(() => {
    if (status !== "idle" || !complete) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter") {
        e.preventDefault();
        onCheck(mistakes <= 2);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [complete, mistakes, onCheck, status]);

  return (
    <div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <h2 className="text-2xl font-black">
          <ChemText text={exercise.prompt ?? "Match the pairs"} />
        </h2>
        {mistakes > 0 && (
          <span className="shrink-0 text-xs font-extrabold text-muted">
            {mistakes} slip{mistakes === 1 ? "" : "s"}
          </span>
        )}
      </div>
      <div className={`mt-6 grid grid-cols-2 gap-3 ${flash ? "moleo-shake" : ""}`}>
        <div className="flex flex-col gap-2">
          {left.map((v) => {
            const done = Boolean(paired[v]);
            return (
              <Button
                key={v}
                size="option"
                variant={done ? "optionGood" : selL === v ? "optionOn" : "option"}
                disabled={done || status !== "idle"}
                onClick={() => pickL(v)}
              >
                <ChemText text={v} />
              </Button>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          {right.map((v) => {
            const done = Object.values(paired).includes(v);
            return (
              <Button
                key={v}
                size="option"
                variant={done ? "optionGood" : selR === v ? "optionOn" : "option"}
                disabled={done || status !== "idle"}
                onClick={() => pickR(v)}
              >
                <ChemText text={v} />
              </Button>
            );
          })}
        </div>
      </div>
      {status === "idle" && (
        <Footer disabled={!complete} onClick={() => onCheck(mistakes <= 2)} />
      )}
    </div>
  );
}

function OrderQ({
  exercise,
  status,
  revealedFirst,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "order" }>;
  status: Status;
  revealedFirst?: string;
  onCheck: (ok: boolean) => void;
}) {
  const pool0 = useMemo(() => shuffle(exercise.items), [exercise.id]);
  const [pool, setPool] = useState(pool0);
  const [built, setBuilt] = useState<string[]>([]);

  useEffect(() => {
    if (!revealedFirst) return;
    setBuilt((b) => {
      if (b.length > 0) return b;
      return [revealedFirst];
    });
    setPool((p) => p.filter((x) => x !== revealedFirst));
  }, [revealedFirst]);

  function add(item: string) {
    setBuilt((b) => [...b, item]);
    setPool((p) => p.filter((x) => x !== item));
  }
  function remove(item: string, idx: number) {
    setBuilt((b) => b.filter((_, i) => i !== idx));
    setPool((p) => [...p, item]);
  }
  const ok =
    built.length === exercise.items.length && built.every((x, i) => x === exercise.items[i]);

  useEffect(() => {
    if (status !== "idle" || built.length !== exercise.items.length) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter") {
        e.preventDefault();
        onCheck(ok);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [built.length, exercise.items.length, ok, onCheck, status]);

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black">
        <ChemText text={exercise.prompt} />
      </h2>
      <div className="mt-5 min-h-20 rounded-[16px] border-2 border-dashed border-line bg-canvas p-3">
        {built.length === 0 && <p className="text-sm font-bold text-faint">Tap in order</p>}
        <div className="flex flex-wrap gap-2">
          {built.map((item, idx) => (
            <button
              key={`${item}-${idx}`}
              className="rounded-full border-2 border-b-4 border-sky bg-sky-soft px-3 py-2 text-sm font-extrabold text-sky"
              onClick={() => status === "idle" && remove(item, idx)}
            >
              {idx + 1}. <ChemText text={item} />
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {pool.map((item) => (
          <button
            key={item}
            className="rounded-full border-2 border-b-4 border-line bg-paper px-3 py-2 text-sm font-extrabold"
            disabled={status !== "idle"}
            onClick={() => add(item)}
          >
            <ChemText text={item} />
          </button>
        ))}
      </div>
      {status === "idle" && (
        <Footer disabled={built.length !== exercise.items.length} onClick={() => onCheck(ok)} />
      )}
    </div>
  );
}

function CftQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "cft" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  // 0..2 = t2g orbitals, 3..4 = eg orbitals, each holds 0, 1, or 2 electrons
  const [slots, setSlots] = useState<[number, number, number, number, number]>([0, 0, 0, 0, 0]);
  const placed = slots.reduce((sum, v) => sum + v, 0);
  const t2gCount = slots[0] + slots[1] + slots[2];
  const egCount = slots[3] + slots[4];
  const unpaired = slots.reduce((sum, v) => sum + (v === 1 ? 1 : 0), 0);

  function tapOrbital(idx: number) {
    if (status !== "idle") return;
    setSlots((prev) => {
      const next = [...prev] as [number, number, number, number, number];
      const cur = next[idx]!;
      const total = prev.reduce((s, x) => s + x, 0);
      if (cur === 0) {
        if (total < exercise.dCount) next[idx] = 1;
      } else if (cur === 1) {
        next[idx] = total < exercise.dCount ? 2 : 0;
      } else {
        next[idx] = 0;
      }
      return next;
    });
  }

  const ok =
    t2gCount === exercise.expectedT2g &&
    egCount === exercise.expectedEg &&
    unpaired === exercise.expectedUnpaired;

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">
        <ChemText text={exercise.prompt} />
      </h2>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
        <span className="rounded-full bg-sky-soft px-3 py-1 text-sky">
          d{exercise.dCount} · {exercise.strongField ? "Strong field (Δ₀ > P)" : "Weak field (Δ₀ < P)"}
        </span>
        <span className="text-muted">
          Placed {placed}/{exercise.dCount} e⁻ · {unpaired} unpaired
        </span>
      </div>

      <div className="mt-5 rounded-[20px] border-2 border-line bg-canvas p-5">
        <div className="flex flex-col items-center">
          <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
            e_g (+0.6 Δ₀)
          </p>
          <div className="mt-2 flex gap-3">
            {[3, 4].map((idx) => (
              <button
                key={idx}
                type="button"
                disabled={status !== "idle"}
                onClick={() => tapOrbital(idx)}
                className="flex h-14 w-14 items-center justify-center gap-0.5 rounded-[14px] border-2 border-b-4 border-line bg-paper text-xl font-black hover:border-sky"
              >
                <span className={slots[idx]! >= 1 ? "text-sky" : "text-faint/25"}>↑</span>
                <span className={slots[idx]! >= 2 ? "text-duo-press" : "text-faint/25"}>↓</span>
              </button>
            ))}
          </div>

          <div className="my-4 w-48 border-t-2 border-dashed border-line" />

          <div className="flex gap-3">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                type="button"
                disabled={status !== "idle"}
                onClick={() => tapOrbital(idx)}
                className="flex h-14 w-14 items-center justify-center gap-0.5 rounded-[14px] border-2 border-b-4 border-line bg-paper text-xl font-black hover:border-sky"
              >
                <span className={slots[idx]! >= 1 ? "text-sky" : "text-faint/25"}>↑</span>
                <span className={slots[idx]! >= 2 ? "text-duo-press" : "text-faint/25"}>↓</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs font-extrabold tracking-wide text-muted uppercase">
            t₂g (−0.4 Δ₀)
          </p>
        </div>

        {status === "idle" && placed > 0 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setSlots([0, 0, 0, 0, 0])}
              className="text-xs font-extrabold text-muted underline"
            >
              Clear orbitals
            </button>
          </div>
        )}
      </div>

      {status === "idle" && (
        <Footer disabled={placed !== exercise.dCount} onClick={() => onCheck(ok)} />
      )}
    </div>
  );
}

function BalanceQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "balance" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  const [coeffs, setCoeffs] = useState<number[]>(() => exercise.terms.map(() => 1));

  function step(idx: number, delta: number) {
    if (status !== "idle") return;
    setCoeffs((prev) => {
      const next = [...prev];
      next[idx] = Math.max(1, Math.min(16, (next[idx] ?? 1) + delta));
      return next;
    });
  }

  const leftTerms = exercise.terms
    .map((t, idx) => ({ ...t, idx }))
    .filter((t) => t.side === "L");
  const rightTerms = exercise.terms
    .map((t, idx) => ({ ...t, idx }))
    .filter((t) => t.side === "R");

  const ok = coeffs.every((c, idx) => c === exercise.coefficients[idx]);

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">
        <ChemText text={exercise.prompt} />
      </h2>

      <div className="mt-5 space-y-4 rounded-[20px] border-2 border-line bg-canvas p-4">
        <div>
          <p className="text-[11px] font-extrabold tracking-wide text-muted uppercase">Reactants</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {leftTerms.map((t, pos) => (
              <div key={t.idx} className="flex items-center gap-1.5">
                {pos > 0 && <span className="font-black text-muted">+</span>}
                <TermStepper
                  formula={t.formula}
                  coeff={coeffs[t.idx] ?? 1}
                  disabled={status !== "idle"}
                  onStep={(d) => step(t.idx, d)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center text-lg font-black text-sky">↓ yields</div>

        <div>
          <p className="text-[11px] font-extrabold tracking-wide text-muted uppercase">Products</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {rightTerms.map((t, pos) => (
              <div key={t.idx} className="flex items-center gap-1.5">
                {pos > 0 && <span className="font-black text-muted">+</span>}
                <TermStepper
                  formula={t.formula}
                  coeff={coeffs[t.idx] ?? 1}
                  disabled={status !== "idle"}
                  onStep={(d) => step(t.idx, d)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {status === "idle" && <Footer disabled={false} onClick={() => onCheck(ok)} />}
    </div>
  );
}

function TermStepper({
  formula,
  coeff,
  disabled,
  onStep,
}: {
  formula: string;
  coeff: number;
  disabled: boolean;
  onStep: (delta: number) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-[14px] border-2 border-line bg-paper px-2 py-1.5">
      <button
        type="button"
        disabled={disabled || coeff <= 1}
        onClick={() => onStep(-1)}
        className="flex size-6 items-center justify-center rounded-md bg-canvas text-sm font-black text-ink disabled:opacity-40"
      >
        −
      </button>
      <span className="min-w-5 text-center font-mono text-sm font-black text-sky">{coeff}</span>
      <button
        type="button"
        disabled={disabled || coeff >= 16}
        onClick={() => onStep(1)}
        className="flex size-6 items-center justify-center rounded-md bg-canvas text-sm font-black text-ink disabled:opacity-40"
      >
        +
      </button>
      <span className="pl-1 text-sm font-bold text-ink">
        <ChemText text={`\\ce{${formula}}`} />
      </span>
    </div>
  );
}

function Footer({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  return (
    <div className="fixed right-0 bottom-0 left-0 border-t-2 border-line bg-paper px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto w-full max-w-[640px]">
        <Button className="w-full uppercase" disabled={disabled} onClick={onClick}>
          Check
        </Button>
      </div>
    </div>
  );
}
