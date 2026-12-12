import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { CATALOG } from "@/lib/content/catalog";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function PracticePage() {
  const missed = useProgress((s) => s.missed);
  const crowns = useProgress((s) => s.crowns);
  const completed = CATALOG.flatMap((u) => u.skills).filter((s) => (crowns[s.id] ?? 0) > 0);

  return (
    <AppShell>
      <div className="pt-6">
        <h1 className="text-3xl font-black">Practice</h1>
        <p className="mt-1 font-bold text-muted">
          Fresh questions every time. Missed ones first, then a mixed drill from the whole book.
        </p>

        <div className="mt-6 rounded-[20px] border-2 border-line p-5">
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
