import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Dumbbell, Flag, Search, Trophy, User } from "lucide-react";
import { useEffect, useState } from "react";
import { applyBackup, decodeSyncCode, type MoleoBackup } from "@/lib/backup";
import { cn } from "@/lib/cn";
import { useHistory } from "@/lib/history";
import { HEARTS_MAX, useProgress } from "@/lib/store";
import { localDateKey } from "@/lib/utils";
import { Mascot } from "./mascot";
import { SearchModal } from "./search-modal";
import { Button } from "./ui/button";

const NAV = [
  { to: "/", label: "Learn", icon: BookOpen },
  { to: "/practice", label: "Practice", icon: Dumbbell },
  { to: "/exam", label: "Exam", icon: Flag },
  { to: "/league", label: "Leagues", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-duo">
      <Mascot size={140} wiggle face="cheer" />
      <p className="mt-4 text-3xl font-black tracking-tight text-white">Moleo</p>
      <p className="mt-1 text-sm font-bold text-white/80">Chemistry, one lesson at a time</p>
    </div>
  );
}

export function TopStats() {
  const hearts = useProgress((s) => s.hearts);
  const streak = useProgress((s) => s.streak);
  const gems = useProgress((s) => s.gems);
  const cram = useProgress((s) => s.cramMode);
  const freeze = useProgress((s) => s.freeze);
  const last = useProgress((s) => s.lastActiveDate);
  const today = localDateKey();
  const d1 = new Date();
  d1.setDate(d1.getDate() - 1);
  const yesterday = localDateKey(d1);
  const d2 = new Date();
  d2.setDate(d2.getDate() - 2);
  const twoDaysAgo = localDateKey(d2);
  const streakAlive =
    last === today || last === yesterday || (freeze && last === twoDaysAgo);
  const streakLive = streakAlive ? streak : 0;

  return (
    <div className="flex items-center justify-end gap-4 px-1">
      <Link to="/profile" className="flex items-center gap-1.5 font-extrabold text-streak">
        <FlameIcon active={streakLive > 0} />
        <span className="tabular-nums">{streakLive}</span>
      </Link>
      <Link to="/shop" className="flex items-center gap-1.5 font-extrabold text-sky">
        <GemIcon />
        <span className="tabular-nums">{gems}</span>
      </Link>
      <Link to="/shop" className="flex items-center gap-1.5 font-extrabold text-heart">
        <HeartIcon />
        <span className="tabular-nums">{cram ? "∞" : hearts}</span>
      </Link>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const regen = useProgress((s) => s.regenHearts);
  const hydrateHistory = useHistory((s) => s.hydrate);
  const [pendingRestore, setPendingRestore] = useState<MoleoBackup | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    void hydrateHistory();
    regen();
    const t = setInterval(regen, 30000);
    return () => clearInterval(t);
  }, [hydrateHistory, regen]);

  useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/restore=([^&]+)/);
    if (!match?.[1]) return;
    const decoded = decodeSyncCode(match[1]);
    if (decoded) setPendingRestore(decoded);
  }, []);

  function clearRestoreParam() {
    const cleaned = window.location.hash.replace(/([?&])restore=[^&]+&?/, (_, sep) =>
      sep === "?" ? "?" : "",
    ).replace(/\?$/, "");
    window.history.replaceState(null, "", `${window.location.pathname}${cleaned || "#/"}`);
  }

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <aside className="fixed top-0 left-0 z-30 hidden h-dvh w-[200px] flex-col border-r-2 border-line bg-paper px-3 py-6 md:flex">
        <Link to="/" className="mb-8 flex items-center gap-2 px-2">
          <Mascot size={40} />
          <span className="text-2xl font-black text-duo">moleo</span>
        </Link>
        <nav className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="mb-1 flex items-center justify-between rounded-[12px] border-2 border-line bg-canvas px-3 py-2.5 text-xs font-extrabold text-muted hover:border-sky hover:text-ink"
          >
            <span className="flex items-center gap-2 uppercase">
              <Search className="size-4 text-sky" /> Search notes
            </span>
            <span className="rounded bg-paper px-1.5 py-0.5 text-[10px]">⌘K</span>
          </button>
          {NAV.map((item) => {
            const on = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-[12px] border-2 px-3 py-3 text-[15px] font-extrabold uppercase tracking-wide",
                  on
                    ? "border-sky bg-sky-soft text-sky"
                    : "border-transparent text-muted hover:bg-canvas",
                )}
              >
                <Icon className="size-6" strokeWidth={2.4} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto px-2 pb-2">
          <TopStats />
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex items-center justify-between border-b-2 border-line bg-paper px-4 py-3 md:hidden">
        <Link to="/" className="flex items-center gap-1.5">
          <Mascot size={32} />
          <span className="text-lg font-black text-duo">moleo</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search notes"
            className="flex size-9 items-center justify-center rounded-full border-2 border-line text-sky"
          >
            <Search className="size-4" />
          </button>
          <TopStats />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[680px] px-4 pb-28 md:ml-[200px] md:max-w-none md:px-10 md:pb-10">
        <div className="mx-auto w-full max-w-[680px]">
          {pendingRestore && (
            <div className="mt-4 rounded-[20px] border-2 border-sky bg-sky-soft p-4">
              <p className="font-black text-ink">
                Restore backup for {pendingRestore.progress.name} ({pendingRestore.progress.xp} XP)?
              </p>
              <p className="mt-1 text-sm font-bold text-muted">
                This replaces your current local progress on this browser.
              </p>
              <div className="mt-3 flex gap-2">
                <Button
                  size="md"
                  className="uppercase"
                  onClick={() => {
                    applyBackup(pendingRestore);
                    setPendingRestore(null);
                    clearRestoreParam();
                  }}
                >
                  Restore progress
                </Button>
                <Button
                  size="md"
                  variant="secondary"
                  className="uppercase"
                  onClick={() => {
                    setPendingRestore(null);
                    clearRestoreParam();
                  }}
                >
                  Dismiss
                </Button>
              </div>
            </div>
          )}
          {children}
        </div>
      </main>

      <nav className="fixed right-0 bottom-0 left-0 z-30 grid grid-cols-5 border-t-2 border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
        {NAV.map((item) => {
          const on = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold uppercase tracking-wide",
                on ? "text-sky" : "text-faint",
              )}
            >
              <Icon className="size-6" strokeWidth={2.5} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

function FlameIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true">
      <path
        d="M11 25c-5.3 0-9-3.6-9-9 0-4.2 2.6-7.4 4.3-10.3C7.4 3.6 8.5 1.6 11 1c0 3.2 1.2 5 2.4 6.6C15 9.4 16.2 11 16.2 13.6c0 .6 0 1.2-.2 1.7 1.4-1.6 2-3.6 2-5.7 2.6 3.2 3.9 6.2 3.9 9 0 5.4-3.7 8.4-9 8.4Z"
        fill={active ? "#FF9600" : "#E5E5E5"}
      />
      <path
        d="M11 23c-3.2 0-5.4-2-5.4-5.2 0-2.4 1.5-4.2 2.6-6 1.5 2.2 2.6 3 4.4 3-1.3-2.4-.8-4.6.4-6.8 2.6 1.8 4 4.2 4 6.8C16.9 20.6 14.6 23 11 23Z"
        fill={active ? "#FFC800" : "#CFCFCF"}
      />
    </svg>
  );
}

function GemIcon() {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
      <path d="M6.2 1.2h9.6L21 7.4 11 19 1 7.4 6.2 1.2Z" fill="#1CB0F6" />
      <path d="M6.2 1.2 11 19 1 7.4 6.2 1.2Z" fill="#81d5fa" />
      <path d="M15.8 1.2 11 19l10-11.6-5.2-6.2Z" fill="#1484c4" />
      <path d="M6.2 1.2h9.6L11 7.4 6.2 1.2Z" fill="#b9ecff" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true">
      <path
        d="M11 18.4s-7.6-4.7-9.4-9.2C.3 6.4 1.6 3 5.2 2.4c2.1-.3 3.9.8 4.8 2.4.9-1.6 2.7-2.7 4.8-2.4 3.6.6 4.9 4 3.6 6.8-1.8 4.5-9.4 9.2-9.4 9.2Z"
        fill="#FF4B4B"
      />
    </svg>
  );
}

export { HEARTS_MAX };
