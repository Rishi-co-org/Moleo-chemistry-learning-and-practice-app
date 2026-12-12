import { useState } from "react";
import { useProgress } from "@/lib/store";
import { Button } from "./ui/button";
import { Mascot } from "./mascot";

const GOALS = [10, 20, 30, 50];

export function Onboarding() {
  const complete = useProgress((s) => s.completeOnboarding);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState(20);
  const [cramMode, setCramMode] = useState(false);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-2 py-8">
      {step === 0 && (
        <div className="moleo-pop flex w-full max-w-md flex-col items-center text-center">
          <Mascot size={160} face="wow" wiggle />
          <h1 className="mt-4 text-3xl font-black text-ink">Hi, I'm Moli.</h1>
          <p className="mt-3 text-lg font-bold text-muted">
            I'll drill Class 12 Chemistry with you the way Duolingo drills Spanish — short
            lessons, instant feedback, and the bits that actually show up in the exam.
          </p>
          <Button className="mt-8 w-full uppercase" onClick={() => setStep(1)}>
            Let's go
          </Button>
        </div>
      )}
      {step === 1 && (
        <div className="moleo-pop flex w-full max-w-md flex-col items-center text-center">
          <Mascot size={120} face="idle" />
          <h2 className="mt-4 text-2xl font-black">What should I call you?</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-6 h-14 w-full rounded-[16px] border-2 border-line px-4 text-center text-lg font-extrabold text-ink outline-none focus:border-sky"
            autoFocus
          />
          <Button
            className="mt-6 w-full uppercase"
            disabled={!name.trim()}
            onClick={() => setStep(2)}
          >
            Continue
          </Button>
        </div>
      )}
      {step === 2 && (
        <div className="moleo-pop flex w-full max-w-md flex-col items-center text-center">
          <Mascot size={120} face="think" />
          <h2 className="mt-4 text-2xl font-black">Daily XP goal</h2>
          <p className="mt-2 font-bold text-muted">Exam tomorrow? Go for 30 or 50.</p>
          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            {GOALS.map((g) => (
              <button
                key={g}
                onClick={() => setGoal(g)}
                className={
                  goal === g
                    ? "h-16 rounded-[16px] border-2 border-b-4 border-sky bg-sky-soft text-lg font-black text-sky"
                    : "h-16 rounded-[16px] border-2 border-b-4 border-line bg-paper text-lg font-black text-ink"
                }
              >
                {g} XP
              </button>
            ))}
          </div>
          <div className="mt-4 w-full text-left">
            <p className="text-xs font-extrabold tracking-wide text-muted uppercase">Heart mode</p>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCramMode(false)}
                className={
                  !cramMode
                    ? "rounded-[16px] border-2 border-b-4 border-sky bg-sky-soft p-3 text-left text-sky"
                    : "rounded-[16px] border-2 border-b-4 border-line bg-paper p-3 text-left text-ink"
                }
              >
                <p className="text-sm font-black">Standard (5 ♥)</p>
                <p className="text-xs font-bold opacity-80">Mistakes cost a heart</p>
              </button>
              <button
                type="button"
                onClick={() => setCramMode(true)}
                className={
                  cramMode
                    ? "rounded-[16px] border-2 border-b-4 border-sky bg-sky-soft p-3 text-left text-sky"
                    : "rounded-[16px] border-2 border-b-4 border-line bg-paper p-3 text-left text-ink"
                }
              >
                <p className="text-sm font-black">Exam night (∞)</p>
                <p className="text-xs font-bold opacity-80">Unlimited hearts</p>
              </button>
            </div>
          </div>
          <Button
            className="mt-6 w-full uppercase"
            onClick={() => complete(name.trim() || "Chemist", goal, cramMode)}
          >
            Start learning
          </Button>
        </div>
      )}
    </div>
  );
}
