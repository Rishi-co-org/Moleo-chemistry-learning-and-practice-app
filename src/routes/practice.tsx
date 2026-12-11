import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { AppShell } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { analyzeWeakSpots } from "@/lib/adaptive/diagnostics";
import { getTotalDueCount } from "@/lib/adaptive/srs";
import { CATALOG } from "@/lib/content/catalog";
import { useHistory } from "@/lib/history";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function PracticePage() {
  const missed = useProgress((s) => s.missed);
  const crowns = useProgress((s) => s.crowns);
  const bestBlitz = useProgress((s) => s.bestBlitzScore);
  const attemptHistory = useHistory((s) => s.attemptHistory);
  const srsMemory = useHistory((s) => s.srsMemory);
  const completed = CATALOG.flatMap((u) => u.skills).filter((s) => (crowns[s.id] ?? 0) > 0);
  const dueCount = useMemo(() => getTotalDueCount(srsMemory), [srsMemory]);
  const diagnostics = useMemo(
    () => analyzeWeakSpots(attemptHistory, srsMemory),
    [attemptHistory, srsMemory],
  );

  return (
    <AppShell>
      <div className="pt-6 pb-8">
        <h1 className="text-3xl font-black">Practice</h1>
        <p className="mt-1 font-bold text-muted">
          Adaptive reviews first, missed questions, and targeted drills for your weakest spots.
        </p>

        {dueCount > 0 && (
          <div className="mt-6 rounded-[20px] border-2 border-gold bg-[#fff8e1] p-5">
            <h2 className="text-xl font-black text-ink">Spaced review</h2>
            <p className="font-bold text-muted">
              {dueCount} card{dueCount === 1 ? "" : "s"} due for memory refresh right now.
            </p>
            <Button variant="gold" asChild className="mt-4 w-full uppercase">
              <Link to="/lesson/$skillId" params={{ skillId: "srs" }}>
                Review due cards ({dueCount})
              </Link>
            </Button>
          </div>
        )}

        <div className="mt-4 rounded-[20px] border-2 border-line p-5">
          <div className="flex items-center gap-4">
            <Mascot size={88} face={missed.length ? "think" : "cheer"} />
            <div>
              <h2 className="text-xl font-black">Missed questions</h2>
              <p className="font-bold text-muted">
                {missed.length
                  ? `${missed.length} waiting. These are the ones that bit you.`
                  : "No misses yet. Take a lesson — I will remember the fumbles."}
              </p>
            </div>
          </div>
          {missed.length > 0 && (
            <Button asChild className="mt-4 w-full uppercase">
              <Link to="/lesson/$skillId" params={{ skillId: "review" }}>
                Repair misses
              </Link>
            </Button>
          )}
        </div>

        <div className="mt-4 rounded-[20px] border-2 border-line p-5">
          <h2 className="text-xl font-black">Quick drill</h2>
          <p className="font-bold text-muted">
            12 mixed questions from across the syllabus. New set every tap.
          </p>
          <Button variant="sky" asChild className="mt-4 w-full uppercase">
            <Link to="/lesson/$skillId" params={{ skillId: "mix" }}>
              Surprise mix
            </Link>
          </Button>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] border-2 border-gold bg-[#fff8e1] p-5">
            <h2 className="text-xl font-black text-ink">60s Reaction Blitz</h2>
            <p className="mt-1 text-sm font-bold text-muted">
              Rapid-fire organic reagents & tests.{bestBlitz > 0 ? ` Best: ${bestBlitz} pts.` : ""}
            </p>
            <Button variant="gold" asChild className="mt-4 w-full uppercase">
              <Link to="/blitz">Start Blitz</Link>
            </Button>
          </div>

          <div className="rounded-[20px] border-2 border-sky bg-sky-soft/35 p-5">
            <h2 className="text-xl font-black text-ink">Chemistry Labs</h2>
            <p className="mt-1 text-sm font-bold text-muted">
              Interactive Nernst cell, Raoult curves, kinetics, & CFT simulator.
            </p>
            <Button variant="sky" asChild className="mt-4 w-full uppercase">
              <Link to="/labs">Open Labs</Link>
            </Button>
          </div>
        </div>

        {diagnostics.totalAttempts > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-extrabold tracking-wide text-muted uppercase">
              Weak spot radar
            </h2>
            {diagnostics.weakConcepts.length === 0 ? (
              <p className="mt-2 rounded-[16px] border-2 border-line p-4 text-sm font-bold text-muted">
                No weak concepts flagged yet ({diagnostics.overallAccuracy}% overall accuracy).
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {diagnostics.weakConcepts.map((w) => (
                  <li
                    key={w.concept}
                    className="flex items-center justify-between gap-3 rounded-[16px] border-2 border-line px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-black text-ink">{w.label}</p>
                      <p className="text-xs font-bold text-muted">
                        {w.accuracy}% accuracy · {w.attempts} attempts · {w.skillTitle}
                      </p>
                    </div>
                    <Button size="pill" className="shrink-0 uppercase" asChild>
                      <Link
                        to="/lesson/$skillId"
                        params={{ skillId: w.skillId }}
                        search={{ concept: w.concept }}
                      >
                        Drill
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            )}

            {diagnostics.kindStats.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {diagnostics.kindStats.map((k) => (
                  <div key={k.kind} className="rounded-[14px] border-2 border-line p-3 text-center">
                    <p className="text-[10px] font-extrabold tracking-wide text-muted uppercase">
                      {k.label}
                    </p>
                    <p className="text-lg font-black tabular-nums">{k.accuracy}%</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <h2 className="mt-8 text-sm font-extrabold tracking-wide text-muted uppercase">
          Skills you have crowned
        </h2>
        {completed.length === 0 ? (
          <p className="mt-2 font-bold text-muted">Finish a lesson on the path to unlock review here.</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {completed.map((s) => (
              <li key={s.id}>
                <Link
                  to="/lesson/$skillId"
                  params={{ skillId: s.id }}
                  className="flex items-center justify-between rounded-[16px] border-2 border-line px-4 py-3 font-extrabold"
                >
                  {s.title}
                  <span className="text-xs tracking-wide text-gold uppercase">New set</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  );
}
