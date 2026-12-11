import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Check, Copy, Download, NotebookPen, Upload, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { analyzeWeakSpots } from "@/lib/adaptive/diagnostics";
import {
  applyBackup,
  buildSyncUrl,
  decodeSyncCode,
  downloadBackupJson,
  validateBackup,
} from "@/lib/backup";
import { CATALOG, catalogSkill, SKILL_COUNT } from "@/lib/content/catalog";
import { useHistory } from "@/lib/history";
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
  const bookmarks = useHistory((s) => s.bookmarks);
  const personalNotes = useHistory((s) => s.personalNotes);
  const attemptHistory = useHistory((s) => s.attemptHistory);
  const srsMemory = useHistory((s) => s.srsMemory);
  const toggleBookmark = useHistory((s) => s.toggleBookmark);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [syncInput, setSyncInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const crowned = CATALOG.flatMap((u) => u.skills).filter((s) => (crowns[s.id] ?? 0) > 0).length;
  const total = SKILL_COUNT;
  const noteEntries = Object.values(personalNotes).sort((a, b) => b.updatedAt - a.updatedAt);
  const diagnostics = useMemo(
    () => analyzeWeakSpots(attemptHistory, srsMemory),
    [attemptHistory, srsMemory],
  );

  async function handleCopySync() {
    try {
      const url = buildSyncUrl();
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setStatusMsg("Sync link copied — open it on another device to restore your progress.");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMsg("Could not access clipboard. Use Export JSON instead.");
    }
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const valid = validateBackup(parsed);
      if (!valid) {
        setStatusMsg("Invalid backup file.");
        return;
      }
      applyBackup(valid);
      setStatusMsg(`Restored backup for ${valid.progress.name} (${valid.progress.xp} XP).`);
    } catch {
      setStatusMsg("Could not read JSON backup file.");
    } finally {
      e.target.value = "";
    }
  }

  function handleRestoreSyncCode() {
    const valid = decodeSyncCode(syncInput);
    if (!valid) {
      setStatusMsg("Invalid or corrupted sync link/code.");
      return;
    }
    applyBackup(valid);
    setSyncInput("");
    setStatusMsg(`Restored backup for ${valid.progress.name} (${valid.progress.xp} XP).`);
  }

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

        {diagnostics.totalAttempts > 0 && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-[20px] border-2 border-line bg-canvas px-4 py-3">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
                Learning insights
              </p>
              <p className="mt-0.5 text-sm font-black text-ink">
                {diagnostics.overallAccuracy}% accuracy · {(diagnostics.avgTimeMs / 1000).toFixed(1)}s / Q
                {diagnostics.weakConcepts[0] ? ` · Focus: ${diagnostics.weakConcepts[0].label}` : ""}
              </p>
            </div>
            <Link to="/practice" className="shrink-0 text-xs font-extrabold text-sky uppercase">
              Radar →
            </Link>
          </div>
        )}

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

        <h2 className="mt-8 text-sm font-extrabold tracking-wide text-muted uppercase">
          Saved bookmarks & notes
        </h2>
        {bookmarks.length === 0 && noteEntries.length === 0 ? (
          <p className="mt-2 rounded-[20px] border-2 border-line p-4 text-sm font-bold text-muted">
            Bookmark formulas or write personal reminders inside any Guidebook to see them here.
          </p>
        ) : (
          <div className="mt-2 space-y-2">
            {bookmarks.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-3 rounded-[16px] border-2 border-line bg-paper px-4 py-3"
              >
                <Bookmark className="size-4 shrink-0 text-streak" fill="currentColor" />
                <Link
                  to="/notes/$skillId"
                  params={{ skillId: b.skillId }}
                  className="min-w-0 flex-1"
                >
                  <p className="truncate text-sm font-black text-ink">{b.label}</p>
                  <p className="text-xs font-bold text-muted">{b.skillTitle}</p>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookmark(b)}
                  aria-label="Remove bookmark"
                  className="flex size-8 items-center justify-center rounded-full text-faint hover:bg-canvas hover:text-ink"
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
            {noteEntries.map((n) => {
              const title = catalogSkill(n.skillId)?.skill.title ?? n.skillId;
              return (
                <Link
                  key={n.skillId}
                  to="/notes/$skillId"
                  params={{ skillId: n.skillId }}
                  className="flex items-start gap-3 rounded-[16px] border-2 border-line bg-canvas px-4 py-3"
                >
                  <NotebookPen className="mt-0.5 size-4 shrink-0 text-sky" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-sky uppercase">{title}</p>
                    <p className="line-clamp-2 text-sm font-semibold text-ink">{n.text}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <h2 className="mt-8 text-sm font-extrabold tracking-wide text-muted uppercase">
          Backup & cross-device transfer
        </h2>
        <div className="mt-2 rounded-[20px] border-2 border-line p-4">
          <p className="text-sm font-bold text-muted">
            No account needed. Export a backup file or copy a sync link to move your progress to
            another browser or phone.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Button
              type="button"
              size="md"
              variant="secondary"
              className="uppercase"
              onClick={downloadBackupJson}
            >
              <Download className="size-4" /> Export
            </Button>
            <Button
              type="button"
              size="md"
              variant="secondary"
              className="uppercase"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="size-4" /> Import
            </Button>
            <Button
              type="button"
              size="md"
              variant="sky"
              className="col-span-2 uppercase sm:col-span-1"
              onClick={handleCopySync}
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? "Copied" : "Sync link"}
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
          <div className="mt-3 flex gap-2">
            <input
              value={syncInput}
              onChange={(e) => setSyncInput(e.target.value)}
              placeholder="Paste sync link or code..."
              className="h-11 min-w-0 flex-1 rounded-[14px] border-2 border-line px-3 text-sm font-bold outline-none focus:border-sky"
            />
            <Button
              type="button"
              size="md"
              disabled={!syncInput.trim()}
              onClick={handleRestoreSyncCode}
              className="uppercase"
            >
              Restore
            </Button>
          </div>
          {statusMsg && <p className="mt-2 text-xs font-extrabold text-sky">{statusMsg}</p>}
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
