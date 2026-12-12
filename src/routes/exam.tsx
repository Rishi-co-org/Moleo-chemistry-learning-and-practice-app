import { createFileRoute, Link } from "@tanstack/react-router";
import { Flag } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { CATALOG } from "@/lib/content/catalog";
import { UNIT_THEME } from "@/lib/utils";

export const Route = createFileRoute("/exam")({ component: ExamPage });

function ExamPage() {
  return (
    <AppShell>
      <div className="pt-6 pb-8">
        <p className="text-xs font-extrabold tracking-[0.16em] text-heart uppercase">
          Tomorrow's paper
        </p>
        <h1 className="text-3xl font-black">Exam radar</h1>
        <p className="mt-2 font-bold text-muted">
          Three highest-yield points from every NCERT unit. If you can explain these out loud, you
          can write the paper.
        </p>

        <ol className="mt-6 space-y-4">
          {CATALOG.map((unit) => {
            const theme = UNIT_THEME[unit.color] ?? UNIT_THEME["unit-1"]!;
            return (
              <li key={unit.id} className="overflow-hidden rounded-[20px] border-2 border-line">
                <div className={`${theme.bg} px-4 py-3 text-white`}>
                  <p className="text-xs font-extrabold tracking-wide uppercase opacity-80">
                    Unit {unit.number}
                  </p>
                  <h2 className="text-xl font-black">{unit.title}</h2>
                </div>
                <ol className="space-y-3 p-4">
                  {unit.examFlags.map((flag, i) => (
                    <li key={flag} className="flex gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-heart-soft font-black text-heart">
                        {i + 1}
                      </span>
                      <p className="pt-0.5 text-[15px] font-bold text-ink">{flag}</p>
                    </li>
                  ))}
                </ol>
                <div className="flex gap-2 border-t-2 border-line px-4 py-3">
                  <Link
                    to="/notes/$skillId"
                    params={{ skillId: unit.skills[0]!.id }}
                    className="inline-flex h-10 items-center gap-1 rounded-full border-2 border-line px-3 text-xs font-extrabold tracking-wide uppercase"
                  >
                    <Flag className="size-3.5" /> Open notes
                  </Link>
                  <Link
                    to="/lesson/$skillId"
                    params={{ skillId: unit.skills[0]!.id }}
                    className="inline-flex h-10 items-center rounded-full bg-duo px-3 text-xs font-extrabold tracking-wide text-white uppercase"
                  >
                    Drill unit
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </AppShell>
  );
}
