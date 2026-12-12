import { Link } from "@tanstack/react-router";
import { BookOpen, Check, Crown, Lock } from "lucide-react";
import { useMemo } from "react";
import { getDueCountBySkill } from "@/lib/adaptive/srs";
import { CATALOG } from "@/lib/content/catalog";
import { useHistory } from "@/lib/history";
import { useProgress } from "@/lib/store";
import { localDateKey, UNIT_THEME } from "@/lib/utils";
import { Mascot } from "./mascot";
import { WelcomeBanner } from "./welcome-banner";

const OFFSETS = [0, 56, 0, -56];

export function SkillPath() {
  const crowns = useProgress((s) => s.crowns);
  const xpToday = useProgress((s) => s.xpToday);
  const xpTodayDate = useProgress((s) => s.xpTodayDate);
  const goal = useProgress((s) => s.dailyGoal);
  const srsMemory = useHistory((s) => s.srsMemory);
  const dueBySkill = useMemo(() => getDueCountBySkill(srsMemory), [srsMemory]);
  const today = localDateKey();
  const todayXp = xpTodayDate === today ? xpToday : 0;
  const goalPct = Math.min(100, Math.round((todayXp / Math.max(goal, 1)) * 100));

  const firstLocked = useMemo(() => {
    for (const unit of CATALOG) {
      for (const skill of unit.skills) {
        if (!crowns[skill.id]) return skill.id;
      }
    }
    return undefined;
  }, [crowns]);

  return (
    <div className="pt-4 pb-8">
      <WelcomeBanner firstLocked={firstLocked} />

      <section className="rounded-[20px] border-2 border-line p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold tracking-wide text-muted uppercase">Daily goal</p>
          <p className="text-sm font-black text-gold">
            {todayXp} / {goal} XP
          </p>
        </div>
        <div className="mt-2 h-4 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-gold transition-[width] duration-300"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      </section>

      <div className="mt-8 flex flex-col items-center">
        {CATALOG.map((unit) => {
          const theme = UNIT_THEME[unit.color] ?? UNIT_THEME["unit-1"]!;
          const done = unit.skills.filter((s) => (crowns[s.id] ?? 0) > 0).length;
          return (
            <section key={unit.id} className="mb-4 w-full">
              <div
                className={`${theme.bg} relative overflow-hidden rounded-[20px] border-b-[6px] border-ink/20 px-5 py-4 text-white`}
              >
                <p className="text-xs font-extrabold tracking-[0.16em] uppercase opacity-80">
                  Unit {unit.number} · {done}/{unit.skills.length} skills
                </p>
                <h2 className="text-2xl font-black">{unit.title}</h2>
                <p className="mt-0.5 max-w-[46ch] text-sm font-bold opacity-90">{unit.blurb}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    to="/notes/$skillId"
                    params={{ skillId: unit.skills[0]!.id }}
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-white/15 px-3 text-xs font-extrabold tracking-wide uppercase"
                  >
                    <BookOpen className="size-3.5" /> Guidebook
                  </Link>
                  <Link
                    to="/exam"
                    className="inline-flex h-9 items-center rounded-full bg-white/15 px-3 text-xs font-extrabold tracking-wide uppercase"
                  >
                    3 exam points
                  </Link>
                </div>
              </div>

              <ol className="relative mx-auto mt-8 flex w-full max-w-[320px] flex-col items-center gap-8 pb-10">
                {unit.skills.map((skill, i) => {
                  const n = crowns[skill.id] ?? 0;
                  const current = firstLocked === skill.id;
                  const locked = Boolean(firstLocked) && !n && !current;
                  const offset = OFFSETS[i % OFFSETS.length]!;
                  return (
                    <li
                      key={skill.id}
                      className="relative flex w-full flex-col items-center"
                      style={{ transform: `translateX(${offset}px)` }}
                    >
                      {current && (
                        <div className="absolute top-1/2 -left-28 hidden -translate-y-1/2 sm:block">
                          <Mascot size={88} face="idle" wiggle />
                        </div>
                      )}
                      <div className="flex flex-col items-center">
                        <Link
                          to={locked ? "/notes/$skillId" : "/lesson/$skillId"}
                          params={{ skillId: skill.id }}
                          className="group relative"
                          aria-label={skill.title}
                        >
                          <span
                            className={[
                              "flex size-[70px] items-center justify-center rounded-[22px] border-b-[6px] text-white",
                              n
                                ? `${theme.bg} ${theme.press}`
                                : current
                                  ? "bg-duo border-duo-press"
                                  : "bg-locked border-line text-locked-ink",
                            ].join(" ")}
                          >
                            {n ? (
                              <Check className="size-8" strokeWidth={3.5} />
                            ) : locked ? (
                              <Lock className="size-7 text-locked-ink" />
                            ) : (
                              <span className="text-2xl font-black">{i + 1}</span>
                            )}
                          </span>
                          {n > 0 && (dueBySkill[skill.id] ?? 0) >= 3 ? (
                            <span className="absolute -top-2 -right-3 rounded-full bg-streak px-2 py-0.5 text-[10px] font-black tracking-wide text-white uppercase shadow-xs">
                              Refresh
                            </span>
                          ) : n > 0 ? (
                            <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-gold text-ink shadow-[0_2px_0_#e5a100]">
                              <Crown className="size-4" />
                            </span>
                          ) : null}
                          {current && (
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-full bg-white px-2 py-0.5 text-[10px] font-black tracking-wide text-sky uppercase shadow-[0_2px_0_#e5e5e5]">
                              Start
                            </span>
                          )}
                        </Link>
                        <Link
                          to="/notes/$skillId"
                          params={{ skillId: skill.id }}
                          className="mt-2 max-w-[140px] text-center text-[13px] leading-tight font-extrabold text-ink"
                        >
                          {skill.title}
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
