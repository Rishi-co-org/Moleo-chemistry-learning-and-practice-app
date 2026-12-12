import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { SKILL_COUNT } from "@/lib/content/catalog";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/profile")({ component: ProfilePage });

function ProfilePage() {
  const name = useProgress((s) => s.name);
  const xp = useProgress((s) => s.xp);
  const gems = useProgress((s) => s.gems);
  const streak = useProgress((s) => s.streak);
  const crowns = useProgress((s) => s.crowns);
  const mute = useProgress((s) => s.mute);
  const cram = useProgress((s) => s.cramMode);
  const freeze = useProgress((s) => s.freeze);
  const toggleMute = useProgress((s) => s.toggleMute);
  const toggleCram = useProgress((s) => s.toggleCram);
  const reset = useProgress((s) => s.reset);
  const crowned = Object.keys(crowns).length;
  const total = SKILL_COUNT;

  return (
    <AppShell>
      <div className="pt-6 pb-8">
        <div className="flex flex-col items-center">
          <Mascot size={120} face="cheer" />
          <h1 className="mt-2 text-3xl font-black">{name}</h1>
          <p className="font-bold text-muted">Class 12 Chemistry · NCERT</p>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Tile label="Total XP" value={String(xp)} />
          <Tile label="Streak" value={String(streak)} />
          <Tile label="Crowns" value={`${crowned}/${total}`} />
        </div>

        <h2 className="mt-8 text-sm font-extrabold tracking-wide text-muted uppercase">Settings</h2>
        <div className="mt-2 overflow-hidden rounded-[20px] border-2 border-line">
          <Row
            title="Cram mode"
            hint={cram ? "Unlimited hearts — exam night" : "Hearts count. Shop to refill."}
            action={
              <button
                onClick={toggleCram}
                className={`h-8 w-14 rounded-full ${cram ? "bg-duo" : "bg-line"}`}
                aria-pressed={cram}
              >
                <span
                  className={`block size-6 rounded-full bg-white transition-transform ${
                    cram ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            }
          />
          <Row
            title="Sound"
            hint={mute ? "Quiet" : "On"}
            action={
              <button
                onClick={toggleMute}
                className={`h-8 w-14 rounded-full ${!mute ? "bg-duo" : "bg-line"}`}
              >
                <span
                  className={`block size-6 rounded-full bg-white transition-transform ${
                    !mute ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            }
          />
          <Row title="Gems" hint={`${gems} in the pouch`} action={<Link className="font-black text-sky" to="/shop">Shop</Link>} />
          <Row title="Streak freeze" hint={freeze ? "Armed for one miss" : "Not armed"} action={null} />
        </div>

        <Button variant="secondary" className="mt-6 w-full uppercase" onClick={reset}>
          Reset progress
        </Button>
      </div>
    </AppShell>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border-2 border-line p-3 text-center">
      <p className="text-[10px] font-extrabold tracking-wide text-muted uppercase">{label}</p>
      <p className="text-xl font-black tabular-nums">{value}</p>
    </div>
  );
}

function Row({
  title,
  hint,
  action,
}: {
  title: string;
  hint: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 border-b-2 border-line px-4 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <p className="font-extrabold">{title}</p>
        <p className="text-sm font-bold text-muted">{hint}</p>
      </div>
      {action}
    </div>
  );
}
