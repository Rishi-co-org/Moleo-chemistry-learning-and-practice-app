import { Link } from "@tanstack/react-router";
import { Bookmark, Flag, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { getBiteForSkill } from "@/lib/content/bites";
import { getComicForSkill } from "@/lib/content/comics";
import type { ChemUnit, NoteBlock, Skill } from "@/lib/content/types";
import { useHistory } from "@/lib/history";
import { UNIT_THEME } from "@/lib/utils";
import { BiteCard } from "./bite-card";
import { ChemText } from "./chem-text";
import { SkillLab } from "./chem-labs";
import { ComicStripCard } from "./comic-strip";
import { Button } from "./ui/button";

function blockLabel(block: NoteBlock): string {
  switch (block.kind) {
    case "qa":
      return block.q;
    case "formula":
      return block.text;
    case "example":
      return block.title;
    case "compare":
      return block.title;
    case "exam":
      return block.items[0] ?? "Exam note";
    default:
      return "";
  }
}

export function NotesView({ unit, skill }: { unit: ChemUnit; skill: Skill }) {
  const theme = UNIT_THEME[unit.color] ?? UNIT_THEME["unit-1"]!;
  const bite = getBiteForSkill(skill.id);
  const comic = getComicForSkill(skill.id);
  const bookmarks = useHistory((s) => s.bookmarks);
  const personalNote = useHistory((s) => s.personalNotes[skill.id]?.text ?? "");
  const toggleBookmark = useHistory((s) => s.toggleBookmark);
  const savePersonalNote = useHistory((s) => s.savePersonalNote);
  const [noteDraft, setNoteDraft] = useState(personalNote);

  useEffect(() => {
    setNoteDraft(personalNote);
  }, [personalNote, skill.id]);

  return (
    <article className="pb-10">
      <div className={`${theme.bg} rounded-[20px] border-b-[6px] border-ink/20 p-5 text-white`}>
        <p className="text-xs font-extrabold tracking-[0.18em] uppercase opacity-80">
          Unit {unit.number} · Guidebook
        </p>
        <h1 className="mt-1 text-2xl font-black">{skill.title}</h1>
        <p className="mt-1 text-sm font-bold opacity-90">{skill.subtitle}</p>
      </div>

      <div className="mt-4 rounded-[16px] border-2 border-heart-soft bg-heart-soft/50 p-4">
        <p className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-heart uppercase">
          <Flag className="size-4" /> Unit exam radar
        </p>
        <ul className="mt-2 space-y-1.5">
          {unit.examFlags.map((f) => (
            <li key={f} className="text-sm font-bold text-ink">
              {f}
            </li>
          ))}
        </ul>
      </div>

      {comic && (
        <div className="mt-5">
          <ComicStripCard strip={comic} badge="Unit Comic" />
        </div>
      )}

      {bite && (
        <div className="mt-5">
          <BiteCard bite={bite} />
        </div>
      )}

      <div className="mt-6 space-y-5">
        {skill.notes.map((block, i) => {
          const id = `${skill.id}-b${i}`;
          const saved = bookmarks.some((b) => b.id === id);
          const label = blockLabel(block);
          const canBookmark = Boolean(label);
          return (
            <div key={i} className="relative">
              <Block block={block} />
              {canBookmark && (
                <button
                  type="button"
                  onClick={() =>
                    toggleBookmark({
                      id,
                      skillId: skill.id,
                      skillTitle: skill.title,
                      label,
                      kind: block.kind,
                    })
                  }
                  aria-label={saved ? "Remove bookmark" : "Bookmark note"}
                  title={saved ? "Saved to bookmarks" : "Bookmark this"}
                  className={`absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full border transition-colors ${
                    saved
                      ? "border-gold bg-[#fff8e1] text-streak"
                      : "border-line bg-paper/90 text-faint hover:text-ink"
                  }`}
                >
                  <Bookmark className="size-4" fill={saved ? "currentColor" : "none"} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <SkillLab skillId={skill.id} />

      <section className="mt-8 rounded-[20px] border-2 border-line bg-canvas p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
            Your study notes ({skill.title})
          </p>
          <span className="text-[11px] font-bold text-faint">Saved locally</span>
        </div>
        <textarea
          value={noteDraft}
          onChange={(e) => {
            const val = e.target.value;
            setNoteDraft(val);
            savePersonalNote(skill.id, val);
          }}
          rows={3}
          placeholder="Write mnemonics, formulas to remember, or tricky exceptions..."
          className="mt-2 w-full rounded-[14px] border-2 border-line bg-paper p-3 text-sm font-semibold text-ink outline-none focus:border-sky"
        />
      </section>

      <div className="sticky bottom-20 mt-8 md:bottom-6">
        <Button asChild className="w-full uppercase">
          <Link to="/lesson/$skillId" params={{ skillId: skill.id }}>
            <Play className="size-4" /> Practice this skill
          </Link>
        </Button>
      </div>
    </article>
  );
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.kind) {
    case "h":
      return (
        <h2 className="pt-2 text-xl font-black text-ink">
          <ChemText text={block.text} />
        </h2>
      );
    case "p":
      return (
        <p className="text-[16px] leading-relaxed font-semibold text-ink-soft">
          <ChemText text={block.text} />
        </p>
      );
    case "bullets":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-[16px] border-2 border-line bg-canvas px-3 py-2.5 text-[15px] leading-snug font-semibold text-ink"
            >
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-duo" />
              <span>
                <ChemText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "formula":
      return (
        <div className="rounded-[16px] border-2 border-sky bg-sky-soft px-4 py-3 pr-12">
          <p className="font-mono text-[15px] font-bold break-words text-ink">
            <ChemText text={block.text} />
          </p>
          {block.note && (
            <p className="mt-1 text-sm font-semibold text-muted">
              <ChemText text={block.note} />
            </p>
          )}
        </div>
      );
    case "qa":
      return (
        <div className="rounded-[16px] border-2 border-line p-4 pr-12">
          <p className="text-xs font-extrabold tracking-wide text-sky uppercase">Q</p>
          <p className="text-[16px] font-black text-ink">
            <ChemText text={block.q} />
          </p>
          <p className="mt-2 text-xs font-extrabold tracking-wide text-duo uppercase">A</p>
          <p className="text-[15px] leading-relaxed font-semibold text-ink-soft">
            <ChemText text={block.a} />
          </p>
        </div>
      );
    case "example":
      return (
        <div className="rounded-[16px] border-2 border-gold bg-[#fff8e1] p-4 pr-12">
          <p className="text-xs font-extrabold tracking-wide text-streak uppercase">
            <ChemText text={block.title} />
          </p>
          <p className="mt-1 text-[15px] leading-relaxed font-semibold text-ink">
            <ChemText text={block.body} />
          </p>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-[16px] border-2 border-line">
          {block.caption && (
            <p className="border-b-2 border-line bg-canvas px-3 py-2 text-xs font-extrabold tracking-wide text-muted uppercase">
              <ChemText text={block.caption} />
            </p>
          )}
          <table className="w-full min-w-[320px] text-left text-sm">
            <thead>
              <tr className="bg-canvas">
                {block.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-black text-ink">
                    <ChemText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-line">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 align-top font-semibold text-ink-soft">
                      <ChemText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "compare":
      return (
        <div>
          <h3 className="mb-2 text-lg font-black">
            <ChemText text={block.title} />
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <CompareCard title={block.left.title} items={block.left.items} tone="sky" />
            <CompareCard title={block.right.title} items={block.right.items} tone="duo" />
          </div>
        </div>
      );
    case "exam":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="rounded-[16px] bg-heart-soft px-3 py-2 pr-12 font-bold text-ink">
              <ChemText text={item} />
            </li>
          ))}
        </ul>
      );
  }
}

function CompareCard({ title, items, tone }: { title: string; items: string[]; tone: "sky" | "duo" }) {
  return (
    <div
      className={
        tone === "sky"
          ? "rounded-[16px] border-2 border-sky bg-sky-soft p-3"
          : "rounded-[16px] border-2 border-duo bg-duo-soft p-3"
      }
    >
      <p className="font-black text-ink">
        <ChemText text={title} />
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((it) => (
          <li key={it} className="text-sm font-semibold text-ink-soft">
            <ChemText text={it} />
          </li>
        ))}
      </ul>
    </div>
  );
}
