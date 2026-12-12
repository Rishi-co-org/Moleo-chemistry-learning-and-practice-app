import { Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import type { Exercise, Skill } from "@/lib/content/types";
import { playComplete, playCorrect, playWrong } from "@/lib/sound";
import { useProgress } from "@/lib/store";
import { answersMatch, shuffle } from "@/lib/utils";
import { Mascot } from "./mascot";
import { Button } from "./ui/button";

type Status = "idle" | "right" | "wrong";

export function LessonPlayer({
  skill,
  exercises,
}: {
  skill: Skill;
  exercises: Exercise[];
}) {
  const navigate = useNavigate();
  const mute = useProgress((s) => s.mute);
  const hearts = useProgress((s) => s.hearts);
  const cram = useProgress((s) => s.cramMode);
  const spendHeart = useProgress((s) => s.spendHeart);
  const award = useProgress((s) => s.award);
  const addCrown = useProgress((s) => s.addCrown);
  const markMissed = useProgress((s) => s.markMissed);
  const tickStreak = useProgress((s) => s.tickStreak);

  const [i, setI] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [correctN, setCorrectN] = useState(0);
  const [done, setDone] = useState(false);
  const [out, setOut] = useState(false);

  const q = exercises[i]!;
  const total = exercises.length;
  const pct = Math.round((i / total) * 100);

  function finishLesson(finalCorrect: number) {
    const xp = 10 + finalCorrect * 2;
    const gems = 4 + Math.floor(finalCorrect / 2);
    award(xp, gems);
    addCrown(skill.id);
    tickStreak();
    playComplete(mute);
    setDone(true);
  }

  function onCheck(ok: boolean) {
    if (status !== "idle") return;
    markMissed(q.id, ok);
    if (ok) {
      playCorrect(mute);
      setCorrectN((n) => n + 1);
      setStatus("right");
    } else {
      playWrong(mute);
      const okHeart = spendHeart();
      if (!okHeart && !cram) {
        setOut(true);
        return;
      }
      setStatus("wrong");
    }
  }

  function onContinue() {
    const wasRight = status === "right";
    const nextCorrect = correctN;
    setStatus("idle");
    if (i + 1 >= total) {
      finishLesson(wasRight ? nextCorrect : nextCorrect);
      return;
    }
    setI((x) => x + 1);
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
    const xp = 10 + correctN * 2;
    const acc = Math.round((correctN / total) * 100);
    return (
      <Screen>
        <Mascot size={150} face="cheer" wiggle />
        <h1 className="mt-3 text-3xl font-black text-duo">Lesson complete!</h1>
        <p className="mt-1 font-bold text-muted">{skill.title}</p>
        <div className="mt-6 grid w-full grid-cols-3 gap-3">
          <Stat label="XP" value={`+${xp}`} tone="gold" />
          <Stat label="Accuracy" value={`${acc}%`} tone="duo" />
          <Stat label="Correct" value={`${correctN}/${total}`} tone="sky" />
        </div>
        <Button className="mt-8 w-full uppercase" onClick={() => navigate({ to: "/" })}>
          Continue
        </Button>
        {skill.notes.length > 0 ? (
          <Button
            variant="secondary"
            className="mt-3 w-full uppercase"
            onClick={() => navigate({ to: "/notes/$skillId", params: { skillId: skill.id } })}
          >
            Review notes
          </Button>
        ) : null}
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
        <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
          {i + 1} / {total} · {skill.title}
        </p>
        <Question key={q.id} exercise={q} status={status} onCheck={onCheck} />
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
                <p className="text-sm font-semibold text-ink">{q.explanation}</p>
              </div>
            </div>
            <Button
              variant={status === "right" ? "primary" : "danger"}
              className="w-full uppercase sm:w-auto sm:min-w-[180px]"
              onClick={onContinue}
            >
              Continue
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Screen({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-6 py-10 text-center">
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
  onCheck,
}: {
  exercise: Exercise;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  switch (exercise.type) {
    case "mcq":
    case "tap":
      return <ChoiceQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "tf":
      return <TfQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "match":
      return <MatchQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "fill":
    case "numeric":
      return <TypeQ exercise={exercise} status={status} onCheck={onCheck} />;
    case "order":
      return <OrderQ exercise={exercise} status={status} onCheck={onCheck} />;
  }
}

function ChoiceQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "mcq" | "tap" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  const options = useMemo(
    () =>
      shuffle(exercise.options.map((text, index) => ({ text, index }))),
    [exercise.id],
  );
  const [sel, setSel] = useState<number | null>(null);

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">{exercise.prompt}</h2>
      <div className="mt-6 flex flex-col gap-3">
        {options.map((opt) => {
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
              disabled={status !== "idle"}
              onClick={() => setSel(opt.index)}
            >
              {opt.text}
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
  return (
    <div>
      <h2 className="mt-2 text-2xl font-black text-ink">{exercise.prompt}</h2>
      <div className="mt-8 grid grid-cols-2 gap-3">
        {[true, false].map((v) => {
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
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "fill" | "numeric" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  const [val, setVal] = useState("");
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
      <h2 className="mt-2 text-2xl font-black text-ink">{exercise.prompt}</h2>
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        disabled={status !== "idle"}
        className="mt-8 h-14 w-full rounded-[16px] border-2 border-line px-4 text-lg font-extrabold outline-none focus:border-sky"
        placeholder={exercise.type === "numeric" ? "Type a number" : "Type your answer"}
        inputMode={exercise.type === "numeric" ? "decimal" : "text"}
        onKeyDown={(e) => {
          if (e.key === "Enter" && val.trim() && status === "idle") onCheck(ok());
        }}
        autoFocus
      />
      {exercise.type === "numeric" && exercise.unit && (
        <p className="mt-2 text-sm font-bold text-muted">Unit: {exercise.unit}</p>
      )}
      {status === "idle" && <Footer disabled={!val.trim()} onClick={() => onCheck(ok())} />}
    </div>
  );
}

function MatchQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "match" }>;
  status: Status;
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
  const [flash, setFlash] = useState(false);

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
      setFlash(true);
      setTimeout(() => {
        setFlash(false);
        setSelL(null);
        setSelR(null);
      }, 280);
    }
  }
  const complete = Object.keys(paired).length === exercise.pairs.length;

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black">{exercise.prompt ?? "Match the pairs"}</h2>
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
                {v}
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
                {v}
              </Button>
            );
          })}
        </div>
      </div>
      {status === "idle" && <Footer disabled={!complete} onClick={() => onCheck(true)} />}
    </div>
  );
}

function OrderQ({
  exercise,
  status,
  onCheck,
}: {
  exercise: Extract<Exercise, { type: "order" }>;
  status: Status;
  onCheck: (ok: boolean) => void;
}) {
  const pool0 = useMemo(() => shuffle(exercise.items), [exercise.id]);
  const [pool, setPool] = useState(pool0);
  const [built, setBuilt] = useState<string[]>([]);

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

  return (
    <div>
      <h2 className="mt-2 text-2xl font-black">{exercise.prompt}</h2>
      <div className="mt-5 min-h-20 rounded-[16px] border-2 border-dashed border-line bg-canvas p-3">
        {built.length === 0 && <p className="text-sm font-bold text-faint">Tap in order</p>}
        <div className="flex flex-wrap gap-2">
          {built.map((item, idx) => (
            <button
              key={`${item}-${idx}`}
              className="rounded-full border-2 border-b-4 border-sky bg-sky-soft px-3 py-2 text-sm font-extrabold text-sky"
              onClick={() => status === "idle" && remove(item, idx)}
            >
              {idx + 1}. {item}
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
            {item}
          </button>
        ))}
      </div>
      {status === "idle" && (
        <Footer disabled={built.length !== exercise.items.length} onClick={() => onCheck(ok)} />
      )}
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
