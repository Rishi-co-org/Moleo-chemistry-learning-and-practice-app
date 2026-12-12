import { useNavigate } from "@tanstack/react-router";
import { BookOpen, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { type SearchHit, searchNotes } from "@/lib/search";
import { UNIT_THEME } from "@/lib/utils";

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    void searchNotes(query).then((res) => {
      if (!alive) return;
      setHits(res);
      setActiveIdx(0);
    });
    return () => {
      alive = false;
    };
  }, [open, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => (hits.length ? (idx + 1) % hits.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) => (hits.length ? (idx - 1 + hits.length) % hits.length : 0));
      } else if (e.key === "Enter" && hits[activeIdx]) {
        e.preventDefault();
        const hit = hits[activeIdx]!;
        onClose();
        void navigate({ to: "/notes/$skillId", params: { skillId: hit.skillId } });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, hits, navigate, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[22px] border-2 border-line bg-paper shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b-2 border-line px-4 py-3">
          <Search className="size-5 shrink-0 text-sky" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, formulas, tests (e.g. Nernst, Tollens, SN1)..."
            className="min-w-0 flex-1 bg-transparent text-sm font-bold text-ink outline-none"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex size-8 items-center justify-center rounded-full text-muted hover:bg-canvas"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm font-bold text-muted">
              No matching notes found for “{query}”.
            </p>
          ) : (
            <ul className="space-y-1">
              {hits.map((hit, idx) => {
                const theme = UNIT_THEME[hit.unitColor] ?? UNIT_THEME["unit-1"]!;
                const selected = idx === activeIdx;
                return (
                  <li key={hit.skillId}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        onClose();
                        void navigate({ to: "/notes/$skillId", params: { skillId: hit.skillId } });
                      }}
                      className={`flex w-full items-start gap-3 rounded-[14px] px-3 py-2.5 text-left ${
                        selected ? "bg-sky-soft/70" : "hover:bg-canvas"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[10px] text-xs font-black text-white ${theme.bg}`}
                      >
                        U{hit.unitNumber}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-black text-ink">
                          {hit.title}{" "}
                          <span className="text-xs font-bold text-muted">· {hit.unitTitle}</span>
                        </p>
                        <p className="line-clamp-1 text-xs font-semibold text-muted">
                          {hit.snippet}
                        </p>
                      </div>
                      <BookOpen className="mt-1 size-4 shrink-0 text-faint" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
