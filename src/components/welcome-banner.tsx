import { Link } from "@tanstack/react-router";
import { ArrowRight, Bookmark, Flame, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { getTotalDueCount } from "@/lib/adaptive/srs";
import { getDailyBite } from "@/lib/content/bites";
import { CATALOG, catalogSkill } from "@/lib/content/catalog";
import { useHistory } from "@/lib/history";
import { useProgress } from "@/lib/store";
import { localDateKey } from "@/lib/utils";
import { BiteCard } from "./bite-card";
import { Mascot } from "./mascot";
import { Button } from "./ui/button";

function daysBetween(fromKey: string, toKey: string): number {
  if (!fromKey) return 0;
  const a = new Date(`${fromKey}T00:00:00`);
  const b = new Date(`${toKey}T00:00:00`);
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
  return Math.max(0, diff);
}

export function WelcomeBanner({ firstLocked }: { firstLocked?: string }) {
  const name = useProgress((s) => s.name);
  const xp = useProgress((s) => s.xp);
  const xpToday = useProgress((s) => s.xpToday);
  const xpTodayDate = useProgress((s) => s.xpTodayDate);
  const dailyGoal = useProgress((s) => s.dailyGoal);
  const streak = useProgress((s) => s.streak);
  const lastActiveDate = useProgress((s) => s.lastActiveDate);
  const missed = useProgress((s) => s.missed);

  const attemptHistory = useHistory((s) => s.attemptHistory);
  const srsMemory = useHistory((s) => s.srsMemory);
  const activeSession = useHistory((s) => s.activeSession);
  const bookmarks = useHistory((s) => s.bookmarks);
  const setActiveSession = useHistory((s) => s.setActiveSession);

  const [windowDays, setWindowDays] = useState<7 | 30>(7);

  const today = localDateKey();
  const dailyBite = useMemo(() => getDailyBite(today), [today]);
  const todayXp = xpTodayDate === today ? xpToday : 0;
  const goalRemaining = Math.max(0, dailyGoal - todayXp);
  const daysAbsent = lastActiveDate ? daysBetween(lastActiveDate, today) : 0;
  const dueCount = useMemo(() => getTotalDueCount(srsMemory), [srsMemory]);

  const hasResume = Boolean(
    activeSession &&
      activeSession.index > 0 &&
      activeSession.index < activeSession.exercises.length,
  );

  const nextSkill = firstLocked ? catalogSkill(firstLocked)?.skill : undefined;
  const fallbackSkill = CATALOG[0]?.skills[0];

  let greeting = "";
  let face: "idle" | "cheer" | "think" | "wow" = "cheer";
  if (xp === 0 && !hasResume) {
    greeting = `Ready for Lesson 1, ${name}? Let's knock out your first Chemistry skill.`;
    face = "wow";
  } else if (hasResume && activeSession) {
    greeting = `Welcome back, ${name}! You left off on ${activeSession.skillTitle} (${activeSession.index}/${activeSession.exercises.length}).`;
    face = "idle";
  } else if (dueCount >= 3) {
    greeting = `Welcome back, ${name}! ${dueCount} review card${dueCount === 1 ? "" : "s"} are due for a quick refresh.`;
    face = "think";
  } else if (todayXp >= dailyGoal) {
    greeting = `Daily goal crushed, ${name}! Want a quick mixed sprint?`;
    face = "cheer";
  } else if (daysAbsent >= 4) {
    greeting = `Been ${daysAbsent} days, ${name} — let's do a quick warm-up to shake off the rust.`;
    face = "think";
  } else if (missed.length > 0) {
    greeting = `Welcome back, ${name}! ${missed.length} missed question${missed.length === 1 ? "" : "s"} waiting for a quick repair.`;
    face = "think";
  } else {
    greeting = `Welcome back, ${name}! ${goalRemaining} XP to hit today's goal${streak > 0 ? ` and keep your ${streak}-day streak going` : ""}.`;
    face = "cheer";
  }

  let ctaLabel = "Start next skill";
  let ctaTo: "/lesson/$skillId" = "/lesson/$skillId";
  let ctaSkillId = nextSkill?.id ?? fallbackSkill?.id ?? "mix";
  let ctaSearch: { resume?: number } | undefined = undefined;

  if (hasResume && activeSession) {
    ctaLabel = `Resume ${activeSession.skillTitle} (${activeSession.index}/${activeSession.exercises.length})`;
    ctaSkillId = activeSession.skillId;
    ctaSearch = { resume: 1 };
  } else if (dueCount >= 3) {
    ctaLabel = `Review ${dueCount} due cards`;
    ctaSkillId = "srs";
  } else if (missed.length >= 3) {
    ctaLabel = `Repair ${missed.length} misses`;
    ctaSkillId = "review";
  } else if (nextSkill) {
    ctaLabel = `Continue: ${nextSkill.title}`;
    ctaSkillId = nextSkill.id;
  } else {
    ctaLabel = "Quick surprise mix";
    ctaSkillId = "mix";
  }

  const activity = useMemo(() => {
    const counts = new Map<string, { total: number; correct: number }>();
    for (const att of attemptHistory) {
      const k = localDateKey(new Date(att.timestamp));
      const cur = counts.get(k) ?? { total: 0, correct: 0 };
      cur.total += 1;
      if (att.correct) cur.correct += 1;
      counts.set(k, cur);
    }

    const days: { key: string; label: string; total: number; correct: number }[] = [];
    const now = new Date();
    for (let offset = windowDays - 1; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const key = localDateKey(d);
      const hit = counts.get(key) ?? { total: 0, correct: 0 };
      const label = d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2);
      days.push({ key, label, total: hit.total, correct: hit.correct });
    }
    const maxCount = Math.max(1, ...days.map((d) => d.total));
    const totalAttempts = days.reduce((s, d) => s + d.total, 0);
    const totalCorrect = days.reduce((s, d) => s + d.correct, 0);
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;
    return { days, maxCount, totalAttempts, accuracy };
  }, [attemptHistory, windowDays]);

  return (
    <section className="mb-4 rounded-[20px] border-2 border-line bg-paper p-4">
      <div className="flex items-start gap-3">
        <Mascot size={58} face={face} className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] leading-snug font-extrabold text-ink">{greeting}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button asChild size="md" className="uppercase">
              <Link to={ctaTo} params={{ skillId: ctaSkillId }} search={ctaSearch}>
                {ctaLabel} <ArrowRight className="size-4" />
              </Link>
            </Button>
            {hasResume && (
              <button
                type="button"
                onClick={() => setActiveSession(null)}
                className="inline-flex h-10 items-center gap-1 rounded-[12px] border-2 border-line px-3 text-xs font-extrabold text-muted hover:bg-canvas"
              >
                <RotateCcw className="size-3.5" /> Discard resume
              </button>
            )}
            {bookmarks.length > 0 && (
              <Link
                to="/profile"
                className="inline-flex h-10 items-center gap-1 rounded-[12px] border-2 border-line px-3 text-xs font-extrabold text-sky hover:bg-sky-soft/40"
              >
                <Bookmark className="size-3.5" /> {bookmarks.length} saved
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 border-t-2 border-line pt-3">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-muted uppercase">
            <Flame className="size-3.5 text-streak" />
            {activity.totalAttempts > 0
              ? `${activity.totalAttempts} questions · ${activity.accuracy}% accuracy (${windowDays}d)`
              : `Activity (${windowDays}d)`}
          </p>
          <div className="flex rounded-full border-2 border-line bg-canvas p-0.5 text-[11px] font-extrabold">
            <button
              type="button"
              onClick={() => setWindowDays(7)}
              className={`rounded-full px-2 py-0.5 ${
                windowDays === 7 ? "bg-paper text-ink shadow-xs" : "text-muted"
              }`}
            >
              7d
            </button>
            <button
              type="button"
              onClick={() => setWindowDays(30)}
              className={`rounded-full px-2 py-0.5 ${
                windowDays === 30 ? "bg-paper text-ink shadow-xs" : "text-muted"
              }`}
            >
              30d
            </button>
          </div>
        </div>

        {windowDays === 7 ? (
          <div className="mt-2.5 grid grid-cols-7 gap-1.5" aria-label="7 day activity">
            {activity.days.map((d) => {
              const hPct = d.total > 0 ? Math.max(20, Math.round((d.total / activity.maxCount) * 100)) : 0;
              return (
                <div key={d.key} className="flex flex-col items-center gap-1" title={`${d.key}: ${d.total} questions`}>
                  <div className="flex h-9 w-full items-end overflow-hidden rounded-[8px] bg-canvas p-0.5">
                    {hPct > 0 && (
                      <div
                        className="w-full rounded-[6px] bg-duo transition-[height] duration-200"
                        style={{ height: `${hPct}%` }}
                      />
                    )}
                  </div>
                  <span className="text-[10px] font-extrabold text-muted">{d.label}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-2.5 grid grid-cols-15 gap-1" aria-label="30 day activity">
            {activity.days.map((d) => {
              const ratio = d.total / activity.maxCount;
              const tone =
                d.total === 0
                  ? "bg-canvas"
                  : ratio > 0.66
                    ? "bg-duo-press"
                    : ratio > 0.33
                      ? "bg-duo"
                      : "bg-duo-soft";
              return (
                <div
                  key={d.key}
                  className={`h-4 rounded-[4px] border border-line/60 ${tone}`}
                  title={`${d.key}: ${d.total} questions`}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 border-t-2 border-line pt-3">
        <BiteCard bite={dailyBite} eyebrow="Today's Chemistry Bite" compact showLink />
      </div>
    </section>
  );
}
