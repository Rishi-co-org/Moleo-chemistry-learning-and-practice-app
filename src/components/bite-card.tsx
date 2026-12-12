import { Link } from "@tanstack/react-router";
import { ArrowRight, Bookmark, Sparkles } from "lucide-react";
import type { BiteCategory, ChemBite } from "@/lib/content/bites";
import { catalogSkill } from "@/lib/content/catalog";
import { useHistory } from "@/lib/history";
import { ChemText } from "./chem-text";

const CATEGORY_META: Record<BiteCategory, { label: string; badgeCls: string }> = {
  "human-body": { label: "Human body", badgeCls: "bg-heart-soft text-heart" },
  medicine: { label: "Medicine", badgeCls: "bg-sky-soft text-sky" },
  everyday: { label: "Everyday life", badgeCls: "bg-[#fff8e1] text-streak" },
  industry: { label: "Industry", badgeCls: "bg-duo-soft text-duo-press" },
  environment: { label: "Environment", badgeCls: "bg-canvas text-ink-soft border border-line" },
};

export function BiteCard({
  bite,
  eyebrow = "Real-World Bite",
  compact = false,
  showLink = false,
}: {
  bite: ChemBite;
  eyebrow?: string;
  compact?: boolean;
  showLink?: boolean;
}) {
  const bookmarks = useHistory((s) => s.bookmarks);
  const toggleBookmark = useHistory((s) => s.toggleBookmark);
  const saved = bookmarks.some((b) => b.id === bite.id);
  const meta = CATEGORY_META[bite.category];
  const skillTitle = catalogSkill(bite.skillId)?.skill.title ?? bite.skillId;

  return (
    <div
      className={`relative rounded-[18px] border-2 border-gold bg-[#fffdf2] ${
        compact ? "p-3.5" : "p-4"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold tracking-wide text-streak uppercase">
            <Sparkles className="size-3.5" /> {eyebrow}
          </span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${meta.badgeCls}`}>
            {meta.label}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            toggleBookmark({
              id: bite.id,
              skillId: bite.skillId,
              skillTitle,
              label: bite.title,
              kind: "bite",
            })
          }
          aria-label={saved ? "Remove Bite bookmark" : "Bookmark Bite"}
          title={saved ? "Saved to bookmarks" : "Bookmark this Bite"}
          className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-gold bg-[#fff8e1] text-streak"
              : "border-line bg-paper text-faint hover:text-ink"
          }`}
        >
          <Bookmark className="size-4" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <h3 className="mt-1.5 text-base font-black text-ink">
        <ChemText text={bite.title} />
      </h3>
      {!compact && (
        <p className="mt-0.5 text-xs font-extrabold text-muted">
          <ChemText text={bite.hook} />
        </p>
      )}
      <p className="mt-1.5 text-sm leading-relaxed font-semibold text-ink-soft">
        <ChemText text={bite.body} />
      </p>

      {showLink && (
        <div className="mt-2.5 flex items-center justify-between text-xs font-extrabold">
          <span className="text-muted">Topic: {skillTitle}</span>
          <Link
            to="/notes/$skillId"
            params={{ skillId: bite.skillId }}
            className="inline-flex items-center gap-1 text-sky hover:underline"
          >
            Read notes <ArrowRight className="size-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
