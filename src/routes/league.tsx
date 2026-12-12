import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";
import { useProgress } from "@/lib/store";
import { LEAGUE_RIVALS } from "@/lib/utils";

export const Route = createFileRoute("/league")({ component: LeaguePage });

function LeaguePage() {
  const name = useProgress((s) => s.name);
  const weekly = useProgress((s) => s.weeklyXp);
  const rows = [
    ...LEAGUE_RIVALS,
    { name: `${name} (you)`, xp: weekly, you: true as const },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <AppShell>
      <div className="pt-6">
        <div className="flex flex-col items-center rounded-[20px] bg-[#7c4dff] px-4 py-6 text-white">
          <Mascot size={96} face="wow" />
          <h1 className="mt-2 text-2xl font-black">Amethyst League</h1>
          <p className="text-sm font-bold opacity-90">This week's XP. Top 3 get bragging rights.</p>
        </div>
        <ol className="mt-4 overflow-hidden rounded-[20px] border-2 border-line">
          {rows.map((row, i) => (
            <li
              key={row.name}
              className={`flex items-center gap-3 border-b-2 border-line px-4 py-3 last:border-b-0 ${
                "you" in row ? "bg-sky-soft" : "bg-paper"
              }`}
            >
              <span className="w-6 text-center font-black text-muted">{i + 1}</span>
              <span
                className={`flex size-10 items-center justify-center rounded-full text-sm font-black ${
                  i === 0 ? "bg-gold" : i === 1 ? "bg-line" : i === 2 ? "bg-[#d7a078]" : "bg-canvas"
                }`}
              >
                {row.name.slice(0, 1)}
              </span>
              <span className="flex-1 font-extrabold">{row.name}</span>
              <span className="font-black text-muted tabular-nums">{row.xp} XP</span>
            </li>
          ))}
        </ol>
      </div>
    </AppShell>
  );
}
